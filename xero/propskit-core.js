(function () {
var M2 = Object.defineProperty;
var L1 = (n) => {
  throw TypeError(n);
};
var I2 = (n, e, t) => e in n ? M2(n, e, { enumerable: !0, configurable: !0, writable: !0, value: t }) : n[e] = t;
var zt = (n, e, t) => I2(n, typeof e != "symbol" ? e + "" : e, t), am = (n, e, t) => e.has(n) || L1("Cannot " + t);
var l = (n, e, t) => (am(n, e, "read from private field"), t ? t.call(n) : e.get(n)), O = (n, e, t) => e.has(n) ? L1("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(n) : e.set(n, t), g = (n, e, t, i) => (am(n, e, "write to private field"), i ? i.call(n, t) : e.set(n, t), t), u = (n, e, t) => (am(n, e, "access private method"), t);
const A4 = () => Promise.resolve().then(() => d4), R2 = ({}), { Fragment: Jp, jsx: E, jsxs: Ct } = R2;
var Je, al, Ri, Gx, Vm, Wu, zo;
class D2 extends HTMLElement {
  constructor() {
    super(...arguments);
    O(this, Ri);
    O(this, Je, null);
    O(this, al, null);
    O(this, Wu, (t) => {
      t.key !== "Enter" && t.key !== " " || (t.preventDefault(), u(this, Ri, Vm).call(this, t));
    });
  }
  static get observedAttributes() {
    return ["open", "visible", "disabled"];
  }
  connectedCallback() {
    u(this, Ri, zo).call(this), requestAnimationFrame(() => {
      u(this, Ri, Gx).call(this), u(this, Ri, zo).call(this);
    });
  }
  disconnectedCallback() {
    l(this, Je) && l(this, al) && (l(this, Je).removeEventListener("click", l(this, al)), l(this, Je).removeEventListener("keydown", l(this, Wu)));
  }
  get open() {
    const t = this.getAttribute("open");
    return t !== null && t !== "false";
  }
  set open(t) {
    const i = this.open;
    t ? this.setAttribute("open", "true") : this.setAttribute("open", "false"), i !== t && this.dispatchEvent(
      new CustomEvent("openchange", {
        detail: { open: t },
        bubbles: !0
      })
    );
  }
  get visible() {
    return this.getAttribute("visible") !== "false";
  }
  set visible(t) {
    const i = this.visible;
    t ? this.setAttribute("visible", "true") : this.setAttribute("visible", "false"), i !== t && this.dispatchEvent(
      new CustomEvent("visibilitychange", {
        detail: { visible: t },
        bubbles: !0
      })
    );
  }
  get disabled() {
    const t = this.getAttribute("disabled");
    return t !== null && t !== "false";
  }
  attributeChangedCallback(t, i, s) {
    if (i !== s) {
      if (t === "open") {
        u(this, Ri, zo).call(this);
        const r = s !== null && s !== "false";
        this.dispatchEvent(
          new CustomEvent("openchange", {
            detail: { open: r },
            bubbles: !0
          })
        );
      }
      if (t === "visible") {
        u(this, Ri, zo).call(this);
        const r = s !== "false";
        this.dispatchEvent(
          new CustomEvent("visibilitychange", {
            detail: { visible: r },
            bubbles: !0
          })
        );
      }
      t === "disabled" && u(this, Ri, zo).call(this);
    }
  }
}
Je = new WeakMap(), al = new WeakMap(), Ri = new WeakSet(), Gx = function() {
  const t = this.querySelector(":scope > .fig-layer-row");
  t && (t.querySelector(".fig-layer-chevron") || (g(this, Je, document.createElement("span")), l(this, Je).className = "fig-layer-chevron", t.prepend(l(this, Je)), g(this, al, u(this, Ri, Vm).bind(this)), l(this, Je).addEventListener("click", l(this, al)), l(this, Je).addEventListener("keydown", l(this, Wu)), u(this, Ri, zo).call(this)));
}, Vm = function(t) {
  this.disabled || (t.stopPropagation(), this.open = !this.open);
}, Wu = new WeakMap(), zo = function() {
  this.hasAttribute("role") || this.setAttribute("role", "treeitem"), this.hasAttribute("tabindex") || this.setAttribute("tabindex", this.disabled ? "-1" : "0"), this.setAttribute("aria-expanded", this.open ? "true" : "false"), this.setAttribute("aria-hidden", this.visible ? "false" : "true"), this.setAttribute("aria-disabled", this.disabled ? "true" : "false"), l(this, Je) && (l(this, Je).setAttribute("role", "button"), l(this, Je).setAttribute("tabindex", this.disabled ? "-1" : "0"), l(this, Je).setAttribute(
    "aria-label",
    this.open ? "Collapse layer" : "Expand layer"
  ), l(this, Je).setAttribute("aria-expanded", this.open ? "true" : "false"), l(this, Je).setAttribute("aria-disabled", this.disabled ? "true" : "false"));
};
customElements.get("fig-layer") || customElements.define("fig-layer", D2);
function Z2() {
  if (typeof navigator > "u")
    return !1;
  const n = navigator.userAgent || "", e = /\b(iPad|iPhone|iPod)\b/.test(n) || /\bMacintosh\b/.test(n) && /\bMobile\b/.test(n), t = /\bAppleWebKit\b/.test(n) && !/\b(Chrome|Chromium|Edg|OPR|SamsungBrowser)\b/.test(n);
  return e || t;
}
function nn(n, e = {}) {
  const t = document.createElement("fig-icon");
  return n && t.setAttribute("name", n), e.size && t.setAttribute("size", e.size), e.className && (t.className = e.className), t;
}
function tn(n, e) {
  requestAnimationFrame(() => {
    n && !n.isConnected || e();
  });
}
function tg(n) {
  n.querySelectorAll(':scope > [slot="prepend"], :scope > [slot="append"]').forEach((e) => {
    if (e.children.length > 0) {
      hm(e);
      return;
    }
    const t = e.textContent.trim();
    if (!t) {
      hm(e);
      return;
    }
    const i = e.dataset.figInputSlotFullText || "", s = i ? Array.from(i)[0]?.toUpperCase() : "", r = t === s ? i : t, a = Array.from(t)[0].toUpperCase();
    e.textContent !== a && (e.textContent = a), r && r !== a ? (e.dataset.figInputSlotFullText = r, e.setAttribute("aria-label", r), X2(e)) : hm(e);
  });
}
function X2(n) {
  n.dataset.figInputSlotTooltipBound !== "true" && (n.dataset.figInputSlotTooltipBound = "true", n.addEventListener("pointerenter", M1), n.addEventListener("pointerleave", Ym), n.addEventListener("focus", M1), n.addEventListener("blur", Ym));
}
function hm(n) {
  Ym({ currentTarget: n }), delete n.dataset.figInputSlotFullText, n.removeAttribute("aria-label");
}
function M1(n) {
  const e = n.currentTarget, t = e?.dataset?.figInputSlotFullText;
  !e || !t || rn.show(e, t);
}
function Ym(n) {
  const e = n.currentTarget;
  e && rn.hide(e);
}
function Ux({
  owner: n,
  onStart: e,
  onEnd: t,
  startClass: i = "",
  endClass: s = "",
  chevronClass: r = ""
} = {}) {
  const o = (a, h) => {
    const c = document.createElement("button");
    return c.className = [
      "fig-overflow",
      `fig-overflow-${a}`,
      a === "start" ? i : s
    ].filter(Boolean).join(" "), c.dataset.figOverflow = a, n && c.setAttribute(`data-fig-${n}-nav`, a), c.setAttribute("tabindex", "-1"), c.setAttribute("aria-label", a === "start" ? "Scroll back" : "Scroll forward"), c.appendChild(
      nn("chevron", {
        size: "small",
        className: ["fig-overflow-chevron", r].filter(Boolean).join(" ")
      })
    ), c.addEventListener("click", (d) => {
      d.preventDefault(), d.stopPropagation(), h?.(d);
    }), c;
  };
  return {
    start: o("start", e),
    end: o("end", t)
  };
}
function Hx(n, e, t = "x", i = 2) {
  if (!n || !e) return !1;
  const s = t === "x", r = s ? e.scrollWidth : e.scrollHeight, o = s ? e.clientWidth : e.clientHeight, a = s ? e.scrollLeft : e.scrollTop, h = r - o > i, c = !h || a <= i, d = !h || a + o >= r - i;
  return n.classList.toggle("overflow-start", !c), n.classList.toggle("overflow-end", !d), h;
}
function Wm(n, e = "x", t = 1) {
  if (!n) return;
  const i = e === "x", r = (i ? n.clientWidth : n.clientHeight) * 0.8 * t;
  n.scrollBy({
    [i ? "left" : "top"]: r,
    behavior: "smooth"
  });
}
function Ba() {
  return typeof customElements < "u" && !!customElements.get("fig-fill-picker");
}
function z2() {
  if (typeof window > "u" || !window.customElements || typeof HTMLButtonElement > "u")
    return !1;
  const n = `fig-builtin-probe-${Math.random().toString(36).slice(2)}`;
  class e extends HTMLButtonElement {
  }
  try {
    return customElements.define(n, e, {
      extends: "button"
    }), document.createElement("button", { is: n }) instanceof e;
  } catch {
    return !1;
  }
}
const Kx = Z2() && !z2(), _2 = (Kx ? Promise.resolve().then(() => r2) : Promise.resolve()).then(() => {
}).catch((n) => {
  throw n;
});
function F0(n, e, t) {
  const i = () => {
    customElements.get(n) || customElements.define(n, e, t);
  };
  if (!Kx) {
    i();
    return;
  }
  _2.then(i).catch((s) => {
    console.error(
      `[figui3] Failed to load customized built-in polyfill for "${n}".`,
      s
    );
  });
}
function Ss() {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
}
function cf() {
  if (!document.body) return null;
  const n = "data-figui-overlay-root";
  let e = document.body.querySelector(`:scope > [${n}]`);
  return e || (e = document.createElement("div"), e.setAttribute(n, ""), document.body.append(e)), e;
}
let F2 = 1e4;
function q2() {
  return F2++;
}
function bs(n, e, t) {
  t && t.trim() ? n.style.setProperty(e, t.trim()) : n.style.removeProperty(e);
}
let Lr = null, I1 = null;
function q0(n = 1, e = 1) {
  return Lr || (Lr = document.createElement("canvas"), I1 = Lr.getContext("2d")), Lr.width !== n && (Lr.width = n), Lr.height !== e && (Lr.height = e), { canvas: Lr, ctx: I1 };
}
var Ja, Tg, Gu, Eg, Lg, Mg, Ee, Jx, tw, ew, iw, sw, Gm, Um, Pf;
class N2 extends HTMLElement {
  constructor() {
    super();
    O(this, Ee);
    zt(this, "type");
    O(this, Ja);
    O(this, Tg, ["aria-label", "aria-labelledby", "aria-describedby", "title"]);
    O(this, Gu, u(this, Ee, sw).bind(this));
    O(this, Eg, u(this, Ee, tw).bind(this));
    O(this, Lg, () => {
      this.button?.matches(":focus-visible") && this.setAttribute("data-focus-visible", "");
    });
    O(this, Mg, () => {
      this.removeAttribute("data-focus-visible");
    });
    this.attachShadow({ mode: "open", delegatesFocus: !0 });
  }
  connectedCallback() {
    if (this.type = this.getAttribute("type") || "button", !this.button) {
      const t = this.type === "select" || this.type === "upload", i = t ? "span" : "button", s = t ? "" : ` type="${this.type}"`;
      this.shadowRoot.innerHTML = `
            <style>
                button, button:hover, button:active, .fig-button-control {
                    padding: 0 var(--spacer-2);
                    appearance: none;
                    display: flex;
                    border: 0;
                    flex: 1;
                    text-align: center;
                    align-items: stretch;
                    justify-content: center;
                    font: inherit;
                    color: inherit;
                    outline: 0;
                    place-items: center; 
                    background: transparent;
                    margin: calc(var(--spacer-2)*-1);
                    height: var(--spacer-4);
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    width: 100%;
                    min-width: 0;
                }
                :host([size="large"]) button,
                :host([size="large"]) .fig-button-control {
                    height: var(--spacer-5);
                }
                :host([size="large"][icon]) button,
                :host([size="large"][icon]) .fig-button-control {
                    padding: 0;
                }
            </style>
            <${i} class="fig-button-control"${s}>
                <slot></slot>
            </${i}>
            `, this.button = this.shadowRoot.querySelector("button, .fig-button-control"), this.button.addEventListener("click", l(this, Eg)), this.button.addEventListener("focus", l(this, Lg)), this.button.addEventListener("blur", l(this, Mg)), this.addEventListener("keydown", l(this, Gu));
    }
    g(this, Ja, this.hasAttribute("selected") && this.getAttribute("selected") !== "false"), u(this, Ee, Pf).call(this);
  }
  get type() {
    return this.getAttribute("type") || "button";
  }
  set type(t) {
    this.setAttribute("type", t);
  }
  get selected() {
    return l(this, Ja);
  }
  set selected(t) {
    this.setAttribute("selected", t);
  }
  static get observedAttributes() {
    return [
      "disabled",
      "selected",
      "type",
      "aria-label",
      "aria-labelledby",
      "aria-describedby",
      "title"
    ];
  }
  attributeChangedCallback(t, i, s) {
    if (i !== s)
      switch (t) {
        case "type": {
          const r = (o) => o === "select" || o === "upload";
          if (r(i || "button") !== r(s || "button")) {
            this.button = null, this.connectedCallback();
            break;
          }
          u(this, Ee, Pf).call(this);
          break;
        }
        case "disabled":
          u(this, Ee, Pf).call(this);
          break;
        case "selected":
          g(this, Ja, s !== null && s !== "false"), u(this, Ee, Gm).call(this);
          break;
        default:
          u(this, Ee, Um).call(this);
          break;
      }
  }
  disconnectedCallback() {
    this.removeEventListener("keydown", l(this, Gu));
  }
}
Ja = new WeakMap(), Tg = new WeakMap(), Gu = new WeakMap(), Eg = new WeakMap(), Lg = new WeakMap(), Mg = new WeakMap(), Ee = new WeakSet(), Jx = function() {
  return this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false";
}, tw = function() {
  if (!u(this, Ee, Jx).call(this)) {
    if (this.type === "toggle" && this.toggleAttribute("selected", !this.hasAttribute("selected")), this.type === "submit") {
      let t = this.closest("form");
      t && t.submit();
    }
    if (this.type === "link") {
      const t = this.getAttribute("href"), i = this.getAttribute("target");
      t && (i ? window.open(t, i) : window.location.href = t);
    }
  }
}, ew = function() {
  return this.type === "select" ? this.querySelector("select, fig-dropdown") : this.type === "upload" ? this.querySelector('input[type="file"], input') : null;
}, iw = function() {
  const t = u(this, Ee, ew).call(this);
  return t instanceof HTMLSelectElement ? t : t?.tagName === "FIG-DROPDOWN" && (t.select || t.querySelector?.("select")) || null;
}, sw = function(t) {
  if (this.type !== "select" || t.key !== "Enter" || t.altKey || t.ctrlKey || t.metaKey || t.shiftKey) return;
  const i = u(this, Ee, iw).call(this);
  if (!(!i || i.disabled || i.multiple) && typeof i.showPicker == "function") {
    t.preventDefault();
    try {
      i.showPicker();
    } catch {
    }
  }
}, Gm = function() {
  if (!this.button) return;
  if (this.type !== "toggle") {
    this.removeAttribute("aria-pressed"), this.button.removeAttribute("aria-pressed");
    return;
  }
  const t = this.hasAttribute("selected") && this.getAttribute("selected") !== "false";
  this.setAttribute("aria-pressed", t ? "true" : "false"), this.button.setAttribute("aria-pressed", t ? "true" : "false");
}, Um = function() {
  this.button && this.button instanceof HTMLButtonElement && l(this, Tg).forEach((t) => {
    const i = this.getAttribute(t);
    i === null ? this.button.removeAttribute(t) : this.button.setAttribute(t, i);
  });
}, Pf = function() {
  if (!this.button) return;
  const t = this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false";
  this.disabled = t, this.button instanceof HTMLButtonElement && (this.button.disabled = t, this.button.type = this.type, this.button.setAttribute("type", this.type)), u(this, Ee, Um).call(this), u(this, Ee, Gm).call(this);
};
customElements.define("fig-button", N2);
var yn, hl, cl, ul, dl, th, fl, pl, Gt, nw, rw, Tc, ow, Hm, Km, lw, aw, hw, Jm, tb;
class B2 extends HTMLElement {
  constructor() {
    super();
    O(this, Gt);
    O(this, yn, "Menu");
    O(this, hl, null);
    // Stores last selected value for dropdown type
    O(this, cl);
    O(this, ul);
    O(this, dl);
    O(this, th, !1);
    O(this, fl, null);
    O(this, pl);
    this.select = document.createElement("select"), this.optionsSlot = document.createElement("slot"), this.attachShadow({ mode: "open" }), g(this, cl, u(this, Gt, lw).bind(this)), g(this, ul, u(this, Gt, aw).bind(this)), g(this, dl, u(this, Gt, hw).bind(this)), g(this, pl, this.slotChange.bind(this));
  }
  get label() {
    return l(this, yn);
  }
  set label(t) {
    g(this, yn, t);
  }
  connectedCallback() {
    this.type = this.getAttribute("type") || "select", g(this, yn, this.getAttribute("label") || l(this, yn)), this.select.setAttribute("aria-label", l(this, yn)), u(this, Gt, Jm).call(this), this.select.isConnected || this.appendChild(this.select), this.optionsSlot.isConnected || this.shadowRoot.appendChild(this.optionsSlot), this.optionsSlot.removeEventListener("slotchange", l(this, pl)), this.optionsSlot.addEventListener("slotchange", l(this, pl)), this.select.removeEventListener("input", l(this, cl)), this.select.removeEventListener("change", l(this, ul)), this.select.removeEventListener("keydown", l(this, dl)), u(this, Gt, ow).call(this);
  }
  slotChange() {
    for (; this.select.firstChild; )
      this.select.firstChild.remove();
    if (u(this, Gt, rw).call(this), this.type === "dropdown") {
      const t = document.createElement("option");
      t.setAttribute("hidden", "true"), t.setAttribute("selected", "true"), t.selected = !0, this.select.appendChild(t);
    }
    this.optionsSlot.assignedNodes().forEach((t) => {
      (t.nodeName === "OPTION" || t.nodeName === "OPTGROUP") && this.select.appendChild(t.cloneNode(!0));
    }), u(this, Gt, tb).call(this, this.value), u(this, Gt, Tc).call(this), this.type === "dropdown" && (this.select.selectedIndex = -1);
  }
  focus() {
    this.select.focus();
  }
  blur() {
    this.select.blur();
  }
  get value() {
    return this.type === "dropdown" ? l(this, hl) : this.select?.value;
  }
  set value(t) {
    this.type === "dropdown" && g(this, hl, t), this.setAttribute("value", t);
  }
  static get observedAttributes() {
    return ["value", "type", "experimental", "label", "disabled"];
  }
  attributeChangedCallback(t, i, s) {
    t === "value" && u(this, Gt, tb).call(this, s), t === "type" && (this.type = s), t === "experimental" && this.slotChange(), t === "label" && (g(this, yn, s), this.select.setAttribute("aria-label", l(this, yn))), t === "disabled" && u(this, Gt, Jm).call(this);
  }
  disconnectedCallback() {
    this.optionsSlot.removeEventListener("slotchange", l(this, pl)), this.select.removeEventListener("input", l(this, cl)), this.select.removeEventListener("change", l(this, ul)), this.select.removeEventListener("keydown", l(this, dl));
  }
}
yn = new WeakMap(), hl = new WeakMap(), cl = new WeakMap(), ul = new WeakMap(), dl = new WeakMap(), th = new WeakMap(), fl = new WeakMap(), pl = new WeakMap(), Gt = new WeakSet(), nw = function() {
  if (typeof CSS > "u" || typeof CSS.supports != "function")
    return !1;
  try {
    return CSS.supports("appearance: base-select") && CSS.supports("selector(::picker(select))");
  } catch {
    return !1;
  }
}, rw = function() {
  if (!(this.getAttribute("experimental") || "").split(/\s+/).filter(Boolean).includes("modern") || !u(this, Gt, nw).call(this)) {
    g(this, th, !1);
    return;
  }
  const s = document.createElement("button");
  s.setAttribute("type", "button"), s.setAttribute("aria-hidden", "true");
  const r = document.createElement("selectedcontent");
  s.appendChild(r), this.select.appendChild(s), g(this, th, !0), g(this, fl, r);
}, Tc = function() {
  if (!l(this, fl)) return;
  const t = this.select.selectedOptions?.[0];
  if (!t) {
    l(this, fl).textContent = "";
    return;
  }
  l(this, fl).innerHTML = t.innerHTML;
}, ow = function() {
  this.select.addEventListener("input", l(this, cl)), this.select.addEventListener("change", l(this, ul)), this.select.addEventListener("keydown", l(this, dl));
}, Hm = function(t) {
  return !t || !(t instanceof Element) ? !1 : !!t.querySelector(
    'fig-checkbox, fig-switch, input[type="checkbox"]'
  );
}, Km = function() {
  typeof this.select.showPicker == "function" && requestAnimationFrame(() => {
    try {
      this.select.showPicker();
    } catch {
    }
  });
}, lw = function(t) {
  const i = t.target.selectedOptions?.[0];
  if (u(this, Gt, Hm).call(this, i)) {
    this.type === "dropdown" && (this.select.selectedIndex = -1), u(this, Gt, Km).call(this);
    return;
  }
  const s = t.target.value;
  this.type === "dropdown" && g(this, hl, s), this.setAttribute("value", s), u(this, Gt, Tc).call(this), this.dispatchEvent(
    new CustomEvent("input", {
      detail: s,
      bubbles: !0,
      composed: !0
    })
  );
}, aw = function(t) {
  const i = t.target.selectedOptions?.[0];
  if (u(this, Gt, Hm).call(this, i)) {
    this.type === "dropdown" && (this.select.selectedIndex = -1), u(this, Gt, Km).call(this);
    return;
  }
  const s = this.type === "dropdown" ? l(this, hl) : this.select.value;
  this.type === "dropdown" && (this.select.selectedIndex = -1), u(this, Gt, Tc).call(this), this.dispatchEvent(
    new CustomEvent("change", {
      detail: s,
      bubbles: !0,
      composed: !0
    })
  );
}, hw = function(t) {
  if (!this.closest('fig-button[type="select"]') && !(t.key !== "Enter" || t.defaultPrevented) && !(l(this, th) && this.select.matches(":open")) && !(t.altKey || t.ctrlKey || t.metaKey || t.shiftKey) && !(this.select.disabled || this.select.multiple) && typeof this.select.showPicker == "function") {
    t.preventDefault();
    try {
      this.select.showPicker();
    } catch {
    }
  }
}, Jm = function() {
  const t = this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false";
  this.select.disabled = t;
}, tb = function(t) {
  this.type !== "dropdown" && (this.select && this.select.querySelectorAll("option").forEach((i, s) => {
    i.value === this.getAttribute("value") && (this.select.selectedIndex = s);
  }), u(this, Gt, Tc).call(this));
};
customElements.define("fig-dropdown", B2);
var Vr, gl, Uu, os, Hu, eh, ih, ml, xn, sh, nh, rh, oh, lh, ah, hh, Ts, ch, Yr, Es, Ls, Mt, eb, ib, sb, nb, cw, Ec, uw, dw, fw, pw, gw, mw, bw, Ow, vw, $r, rb, yw, uh, xw;
const kt = class kt extends HTMLElement {
  constructor() {
    super();
    O(this, Mt);
    O(this, ih);
    O(this, ml);
    O(this, xn);
    O(this, sh);
    O(this, nh);
    O(this, rh);
    O(this, oh);
    O(this, lh);
    O(this, ah);
    O(this, hh);
    O(this, Ts, null);
    O(this, ch, null);
    O(this, Yr, null);
    O(this, Es);
    O(this, Ls, !1);
    this.action = this.getAttribute("action") || "hover";
    let t = parseInt(this.getAttribute("delay"));
    this.delay = isNaN(t) ? 500 : t, g(this, ih, u(this, Mt, vw).bind(this)), g(this, ml, this.hidePopupOutsideClick.bind(this)), g(this, xn, this.showDelayedPopup.bind(this)), g(this, sh, u(this, Mt, dw).bind(this)), g(this, nh, u(this, Mt, fw).bind(this)), g(this, rh, u(this, Mt, pw).bind(this)), g(this, oh, u(this, Mt, gw).bind(this)), g(this, lh, u(this, Mt, mw).bind(this)), g(this, hh, u(this, Mt, bw).bind(this)), g(this, ah, () => {
      clearTimeout(this.timeout), this.destroy(), this.isOpen = !1;
    });
  }
  connectedCallback() {
    var t;
    u(t = kt, $r, rb).call(t), this.setup(), u(this, Mt, sb).call(this), this.setupEventListeners(), g(this, Ts, this.closest("dialog")), l(this, Ts) && l(this, Ts).addEventListener("close", l(this, ah));
  }
  disconnectedCallback() {
    clearTimeout(this.timeout), this.destroy(), u(this, Mt, nb).call(this), u(this, Mt, ib).call(this), document.removeEventListener(
      "mousedown",
      l(this, ih),
      !0
    ), document.removeEventListener("keydown", l(this, hh), !0), l(this, Ts) && (l(this, Ts).removeEventListener("close", l(this, ah)), g(this, Ts, null)), this.action === "click" && document.body.removeEventListener(
      "click",
      l(this, ml)
    ), clearTimeout(l(this, Es)), l(kt, os) === this && g(kt, os, null);
  }
  setup() {
    this.style.display = "contents";
  }
  render() {
    this.destroy();
    const t = typeof HTMLElement < "u" && "popover" in HTMLElement.prototype, i = document.createElement("span");
    this.popup = document.createElement("dialog", { is: "fig-popup" }), this.popup.setAttribute("is", "fig-popup"), this.popup.setAttribute("variant", "tooltip"), this.popup.setAttribute("data-tooltip-managed", ""), this.popup.setAttribute("role", "tooltip"), this.popup.setAttribute("closedby", "closerequest"), t && this.popup.setAttribute("popover", "manual");
    const s = Ss();
    this.popup.setAttribute("id", s);
    const r = this.getAttribute("theme");
    r && this.popup.setAttribute("theme", r);
    const o = this.getAttribute("pointer");
    if (o !== null && this.popup.setAttribute("pointer", o), this.popup.append(i), i.innerText = this.getAttribute("text") ?? "", this.firstElementChild && this.firstElementChild.setAttribute("aria-describedby", s), t)
      (cf() ?? document.body).append(this.popup);
    else {
      const a = this.closest("dialog");
      a && a.open ? a.append(this.popup) : (cf() ?? document.body).append(this.popup);
    }
    this.popup.anchor = this.firstElementChild;
  }
  destroy() {
    this.popup && (u(this, Mt, cw).call(this, this.popup.id), this.popup.hidePopup?.(), this.popup.remove(), this.popup = null), this.action === "click" && document.body.removeEventListener(
      "click",
      l(this, ml)
    );
  }
  isTouchDevice() {
    return "ontouchstart" in window || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0;
  }
  setupEventListeners() {
    this.action === "click" && document.body.addEventListener("click", l(this, ml)), document.addEventListener("mousedown", l(this, ih), !0), document.addEventListener("keydown", l(this, hh), !0);
  }
  showDelayedPopup() {
    if (!l(this, Mt, Ec)) {
      if (clearTimeout(this.timeout), u(this, Mt, uw).call(this)) {
        this.render(), this.showPopup();
        return;
      }
      this.timeout = setTimeout(() => {
        this.render(), this.showPopup();
      }, this.delay);
    }
  }
  showPopup() {
    l(this, Ts) && !l(this, Ts).open || this.firstElementChild && (this.action === "hover" && l(kt, os) && l(kt, os) !== this && l(kt, os).hidePopup(), this.popup || this.render(), this.popup.anchor = this.firstElementChild, this.popup.open = !0, this.isOpen = !0, this.action === "hover" && g(kt, os, this), g(kt, Vr, Date.now()));
  }
  hidePopup() {
    if (l(this, Mt, Ec)) return;
    clearTimeout(this.timeout), clearTimeout(l(this, Es));
    const t = this.isOpen;
    this.popup && this.destroy(), this.isOpen = !1, l(kt, os) === this && g(kt, os, null), t && g(kt, gl, Date.now());
  }
  hidePopupOutsideClick(t) {
    this.isOpen && !this.popup.contains(t.target) && this.hidePopup();
  }
  static get observedAttributes() {
    return ["action", "delay", "open", "pointer", "show", "text", "theme"];
  }
  get text() {
    return this.getAttribute("text") ?? "";
  }
  set text(t) {
    this.setAttribute("text", t);
  }
  get open() {
    return this.hasAttribute("open") && this.getAttribute("open") === "true";
  }
  set open(t) {
    this.setAttribute("open", t);
  }
  attributeChangedCallback(t, i, s) {
    if (t === "action" && (this.action = s), t === "delay") {
      let r = parseInt(s);
      this.delay = isNaN(r) ? 500 : r;
    }
    t === "open" && requestAnimationFrame(s === "true" ? () => {
      this.showDelayedPopup();
    } : () => {
      this.hidePopup();
    }), t === "show" && (s !== null && s !== "false" ? this.showPopup() : this.hidePopup()), t === "text" && u(this, Mt, Ow).call(this, s ?? ""), t === "pointer" && this.popup && (s !== null ? this.popup.setAttribute("pointer", s) : this.popup.removeAttribute("pointer")), t === "theme" && this.popup && (s ? this.popup.setAttribute("theme", s) : this.popup.removeAttribute("theme"));
  }
  static show(t, i, s = {}) {
    var c;
    u(c = kt, $r, rb).call(c), kt.hide(t);
    const r = s.delay ?? 500, a = Date.now() - l(kt, Vr) < l(kt, Uu) ? 0 : r, h = { timeout: null, popup: null };
    l(kt, uh).set(t, h), l(kt, eh).add(t), h.timeout = setTimeout(() => {
      const d = typeof HTMLElement < "u" && "popover" in HTMLElement.prototype, f = document.createElement("dialog", { is: "fig-popup" });
      f.setAttribute("is", "fig-popup"), f.setAttribute("variant", "tooltip"), f.setAttribute("data-tooltip-managed", ""), f.setAttribute("role", "tooltip"), f.setAttribute("closedby", "closerequest"), d && f.setAttribute("popover", "manual");
      const p = document.createElement("span");
      if (p.innerText = i, f.append(p), d)
        (cf() ?? document.body).append(f);
      else {
        const m = t.closest?.("dialog");
        m && m.open ? m.append(f) : (cf() ?? document.body).append(f);
      }
      f.anchor = t, f.open = !0, h.popup = f, g(kt, Vr, Date.now());
    }, a);
  }
  static hide(t) {
    const i = l(kt, uh).get(t);
    i && (clearTimeout(i.timeout), i.popup && (i.popup.remove(), g(kt, gl, Date.now())), l(kt, uh).delete(t), l(kt, eh).delete(t));
  }
};
Vr = new WeakMap(), gl = new WeakMap(), Uu = new WeakMap(), os = new WeakMap(), Hu = new WeakMap(), eh = new WeakMap(), ih = new WeakMap(), ml = new WeakMap(), xn = new WeakMap(), sh = new WeakMap(), nh = new WeakMap(), rh = new WeakMap(), oh = new WeakMap(), lh = new WeakMap(), ah = new WeakMap(), hh = new WeakMap(), Ts = new WeakMap(), ch = new WeakMap(), Yr = new WeakMap(), Es = new WeakMap(), Ls = new WeakMap(), Mt = new WeakSet(), eb = function() {
  return this.firstElementChild;
}, ib = function() {
  l(this, Yr)?.disconnect(), g(this, Yr, null);
}, sb = function() {
  if (u(this, Mt, nb).call(this), this.action === "manual") return;
  const t = u(this, Mt, eb).call(this);
  if (!t) {
    !l(this, Yr) && typeof MutationObserver < "u" && (g(this, Yr, new MutationObserver(() => {
      u(this, Mt, eb).call(this) && (u(this, Mt, ib).call(this), u(this, Mt, sb).call(this));
    })), l(this, Yr).observe(this, { childList: !0 }));
    return;
  }
  g(this, ch, t), this.action === "hover" ? (this.isTouchDevice() || (t.addEventListener("pointerenter", l(this, xn)), t.addEventListener("pointerleave", l(this, sh))), t.addEventListener("touchstart", l(this, nh), {
    passive: !0
  }), t.addEventListener("touchmove", l(this, rh), {
    passive: !0
  }), t.addEventListener("touchend", l(this, oh), {
    passive: !0
  }), t.addEventListener("touchcancel", l(this, lh), {
    passive: !0
  })) : this.action === "click" && (t.addEventListener("click", l(this, xn)), t.addEventListener("touchstart", l(this, xn), {
    passive: !0
  }));
}, nb = function() {
  const t = l(this, ch);
  t && (this.action === "hover" ? (t.removeEventListener("pointerenter", l(this, xn)), t.removeEventListener("pointerleave", l(this, sh)), t.removeEventListener("touchstart", l(this, nh)), t.removeEventListener("touchmove", l(this, rh)), t.removeEventListener("touchend", l(this, oh)), t.removeEventListener("touchcancel", l(this, lh))) : this.action === "click" && (t.removeEventListener("click", l(this, xn)), t.removeEventListener("touchstart", l(this, xn))), g(this, ch, null));
}, cw = function(t) {
  const i = this.firstElementChild;
  if (!i || !t) return;
  const s = i.getAttribute("aria-describedby");
  if (!s) return;
  const r = s.split(/\s+/).filter((o) => o && o !== t).join(" ");
  r ? i.setAttribute("aria-describedby", r) : i.removeAttribute("aria-describedby");
}, Ec = function() {
  return this.hasAttribute("show") && this.getAttribute("show") !== "false";
}, uw = function() {
  const t = Date.now(), i = l(kt, Uu);
  return !!(this.action === "hover" && l(kt, os) || l(kt, Vr) && t - l(kt, Vr) < i || l(kt, gl) && t - l(kt, gl) < i);
}, // Pointer event handlers
dw = function(t) {
  l(this, Ls) || this.hidePopup();
}, // Touch event handlers for mobile support
fw = function(t) {
  this.action === "hover" && (g(this, Ls, !0), clearTimeout(l(this, Es)), this.showDelayedPopup());
}, pw = function(t) {
  this.action === "hover" && l(this, Ls) && (clearTimeout(l(this, Es)), g(this, Es, setTimeout(() => {
    g(this, Ls, !1), this.hidePopup();
  }, 150)));
}, gw = function(t) {
  this.action === "hover" && l(this, Ls) && (clearTimeout(l(this, Es)), g(this, Es, setTimeout(() => {
    g(this, Ls, !1), this.hidePopup();
  }, 300)));
}, mw = function(t) {
  this.action === "hover" && l(this, Ls) && (g(this, Ls, !1), clearTimeout(l(this, Es)), this.hidePopup());
}, bw = function(t) {
  !this.isOpen && !this.popup || t.key !== "Escape" || (t.preventDefault(), this.hidePopup(), this.firstElementChild?.focus?.());
}, Ow = function(t) {
  if (!this.popup) return;
  const i = this.popup.firstElementChild ?? this.popup.firstChild;
  i && (i.innerText = t);
}, vw = function(t) {
  if (!this.isOpen) return;
  const i = t.target;
  this.popup && this.popup.contains(i) || (i.tagName === "SELECT" || i.hasAttribute("popover") || i.closest("dialog")) && this.hidePopup();
}, $r = new WeakSet(), rb = function() {
  if (l(kt, Hu)) return;
  g(kt, Hu, !0);
  const t = () => {
    var s;
    u(s = kt, $r, yw).call(s);
  }, i = () => {
    var s;
    u(s = kt, $r, xw).call(s);
  };
  document.documentElement.addEventListener(
    "mouseleave",
    t
  ), document.addEventListener("mouseout", (s) => {
    s.relatedTarget || t();
  }), document.addEventListener("scroll", i, {
    capture: !0,
    passive: !0
  }), window.addEventListener("scroll", i, { passive: !0 }), window.visualViewport?.addEventListener("scroll", i, {
    passive: !0
  }), window.visualViewport?.addEventListener("resize", i, {
    passive: !0
  });
  try {
    const s = window.frameElement;
    s && s.addEventListener("mouseleave", t);
  } catch {
  }
  window.addEventListener("message", (s) => {
    s?.data?.type === "figui:dismiss-tooltips" && (window.parent !== window && s.source !== window.parent || t());
  });
}, yw = function() {
  for (const t of document.querySelectorAll("fig-tooltip"))
    t instanceof kt && t.action === "hover" && (l(t, Mt, Ec) || (t.isOpen || t.timeout) && t.hidePopup());
}, uh = new WeakMap(), xw = function() {
  for (const t of document.querySelectorAll("fig-tooltip"))
    t instanceof kt && (l(t, Mt, Ec) || (t.isOpen || t.timeout) && t.hidePopup());
  for (const t of Array.from(l(kt, eh)))
    kt.hide(t);
}, O(kt, $r), O(kt, Vr, 0), O(kt, gl, 0), O(kt, Uu, 1e3), O(kt, os, null), O(kt, Hu, !1), O(kt, eh, /* @__PURE__ */ new Set()), O(kt, uh, /* @__PURE__ */ new WeakMap());
let rn = kt;
customElements.define("fig-tooltip", rn);
var bl, Ol, vl, Cr, ob, Sw, kw;
class ww extends HTMLElement {
  constructor() {
    super(...arguments);
    O(this, Cr);
    O(this, bl, null);
    O(this, Ol, null);
    O(this, vl, null);
  }
  connectedCallback() {
    g(this, bl, this.textContent), tn(this, () => {
      u(this, Cr, ob).call(this), u(this, Cr, Sw).call(this);
    });
  }
  disconnectedCallback() {
    u(this, Cr, kw).call(this);
  }
  attributeChangedCallback(t, i, s) {
    i !== s && l(this, bl) !== null && u(this, Cr, ob).call(this);
  }
}
bl = new WeakMap(), Ol = new WeakMap(), vl = new WeakMap(), Cr = new WeakSet(), ob = function() {
  const t = this.getAttribute("position") || "right", i = l(this, bl) || "";
  if (t === "middle") {
    const s = this.getAttribute("tail");
    let r;
    if (s) {
      const h = i.lastIndexOf(s);
      r = h > 0 ? h : Math.ceil(i.length / 2);
    } else
      r = Math.ceil(i.length / 2);
    this.innerHTML = "";
    const o = document.createElement("span");
    o.className = "start", o.textContent = i.slice(0, r);
    const a = document.createElement("span");
    a.className = "end", a.textContent = i.slice(r), this.appendChild(o), this.appendChild(a);
  } else
    this.textContent = i;
}, Sw = function() {
  !this.hasAttribute("tooltip") || this.getAttribute("tooltip") === "false" || (g(this, Ol, () => {
    this.scrollWidth <= this.clientWidth || rn.show(this, l(this, bl));
  }), g(this, vl, () => {
    rn.hide(this);
  }), this.addEventListener("pointerenter", l(this, Ol)), this.addEventListener("pointerleave", l(this, vl)));
}, kw = function() {
  l(this, Ol) && this.removeEventListener("pointerenter", l(this, Ol)), l(this, vl) && this.removeEventListener("pointerleave", l(this, vl)), rn.hide(this);
}, zt(ww, "observedAttributes", ["position", "tail"]);
customElements.define("fig-truncate", ww);
class j2 extends HTMLDialogElement {
  constructor() {
    super(), this._figInit();
  }
  // Lazy initializer used by both the native constructor path and the
  // Safari `is="..."` polyfill (which prototype-swaps existing nodes
  // without invoking the constructor, so class fields are never set).
  _figInit() {
    this._figInitialized || (this._figInitialized = !0, this._isDragging = !1, this._dragPending = !1, this._dragStartPos = { x: 0, y: 0 }, this._dragOffset = { x: 0, y: 0 }, this._resizeObserver = null, this._mutationObserver = null, this._autoResizeRafId = 0, this._offset = 16, this._positionInitialized = !1, this._dragThreshold = 3, this._boundPointerDown = this._handlePointerDown.bind(this), this._boundPointerMove = this._handlePointerMove.bind(this), this._boundPointerUp = this._handlePointerUp.bind(this), this._boundClose = this.close.bind(this), this._boundIframeMessage = this._handleIframeMessage.bind(this), this._boundContentMutation = this._scheduleAutoResize.bind(this), this._boundContentResize = this._scheduleAutoResize.bind(this), this._boundRestoreFocus = this._restoreFocus.bind(this), this._boundIframeMouseLeave = this._handleIframeMouseLeave.bind(this), this._iframeDismissMutationObserver = null, this._previousFocus = null);
  }
  get autoresize() {
    return this.hasAttribute("autoresize") && this.getAttribute("autoresize") !== "false";
  }
  connectedCallback() {
    this._figInit(), this.modal = this.hasAttribute("modal") && this.getAttribute("modal") !== "false", this.drag = this.hasAttribute("drag") && this.getAttribute("drag") !== "false", this._ensureHeader(), tn(this, () => {
      this._addCloseListeners(), this._setupDragListeners(), this._applyPosition(), this._syncAutoResize(), this._setupIframeDismissListeners(), this._syncA11y();
    }), window.addEventListener("message", this._boundIframeMessage);
  }
  disconnectedCallback() {
    this._figInit(), this._removeDragListeners(), this.querySelectorAll("fig-button[close-dialog]").forEach((e) => {
      e.removeEventListener("click", this._boundClose);
    }), window.removeEventListener("message", this._boundIframeMessage), this._teardownAutoResize(), this._teardownIframeDismissListeners(), this.removeEventListener("close", this._boundRestoreFocus);
  }
  _captureFocusBeforeOpen() {
    const e = document.activeElement;
    this._previousFocus = e instanceof HTMLElement && e !== document.body && !this.contains(e) ? e : null;
  }
  _restoreFocus() {
    const e = this._previousFocus;
    if (this._previousFocus = null, !e?.isConnected) return;
    const t = document.activeElement;
    t && t !== document.body && !this.contains(t) || requestAnimationFrame(() => e.focus?.());
  }
  show() {
    return this._captureFocusBeforeOpen(), this.addEventListener("close", this._boundRestoreFocus, { once: !0 }), super.show();
  }
  showModal() {
    return this._captureFocusBeforeOpen(), this.addEventListener("close", this._boundRestoreFocus, { once: !0 }), super.showModal();
  }
  _handleIframeMouseLeave(e) {
    const t = e?.currentTarget;
    if (t instanceof HTMLIFrameElement)
      try {
        t.contentWindow?.postMessage({ type: "figui:dismiss-tooltips" }, "*");
      } catch {
      }
  }
  _syncIframeDismissListeners() {
    for (const e of this.querySelectorAll(":scope > iframe"))
      e instanceof HTMLIFrameElement && e.dataset.figuiDismissBound !== "true" && (e.dataset.figuiDismissBound = "true", e.addEventListener("mouseleave", this._boundIframeMouseLeave));
  }
  _setupIframeDismissListeners() {
    this._syncIframeDismissListeners(), !this._iframeDismissMutationObserver && (this._iframeDismissMutationObserver = new MutationObserver(() => {
      this._syncIframeDismissListeners();
    }), this._iframeDismissMutationObserver.observe(this, {
      childList: !0,
      subtree: !1
    }));
  }
  _teardownIframeDismissListeners() {
    this._iframeDismissMutationObserver?.disconnect(), this._iframeDismissMutationObserver = null;
    for (const e of this.querySelectorAll(":scope > iframe"))
      e.removeEventListener("mouseleave", this._boundIframeMouseLeave), delete e.dataset.figuiDismissBound;
  }
  _handleIframeMessage(e) {
    if (!this.autoresize) return;
    const t = e?.data;
    if (!t || t.type !== "figui:iframe-resize") return;
    const i = e.source;
    if (!i) return;
    const s = Array.from(this.querySelectorAll("iframe")).find(
      (r) => r.contentWindow === i
    );
    s && this._resizeForIframe(s, t);
  }
  _syncAutoResize() {
    this.autoresize ? (this._setupAutoResize(), this._scheduleAutoResize()) : this._teardownAutoResize();
  }
  _setupAutoResize() {
    if (!this._resizeObserver) {
      this._resizeObserver = new ResizeObserver(this._boundContentResize);
      for (const e of this.children)
        try {
          this._resizeObserver.observe(e);
        } catch {
        }
    }
    this._mutationObserver || (this._mutationObserver = new MutationObserver((e) => {
      for (const t of e)
        t.addedNodes?.forEach((i) => {
          if (i instanceof Element && i.parentElement === this)
            try {
              this._resizeObserver?.observe(i);
            } catch {
            }
        });
      this._scheduleAutoResize();
    }), this._mutationObserver.observe(this, {
      childList: !0,
      subtree: !0,
      attributes: !0,
      characterData: !0
    }));
  }
  _teardownAutoResize() {
    this._resizeObserver && (this._resizeObserver.disconnect(), this._resizeObserver = null), this._mutationObserver && (this._mutationObserver.disconnect(), this._mutationObserver = null), this._autoResizeRafId && (cancelAnimationFrame(this._autoResizeRafId), this._autoResizeRafId = 0);
  }
  _scheduleAutoResize() {
    this.autoresize && (this._autoResizeRafId || (this._autoResizeRafId = requestAnimationFrame(() => {
      this._autoResizeRafId = 0, this._applyAutoResize();
    })));
  }
  _applyAutoResize() {
    this.autoresize && (this.querySelector(":scope > iframe") || this._resizeToContent(null));
  }
  _computeChrome(e) {
    const t = window.getComputedStyle(this), i = parseFloat(t.paddingTop || "0") + parseFloat(t.paddingBottom || "0") + parseFloat(t.borderTopWidth || "0") + parseFloat(t.borderBottomWidth || "0");
    let s = 0;
    const r = parseFloat(t.rowGap || t.gap || "0") || 0;
    let o = 0;
    for (const a of this.children) {
      const h = a.getBoundingClientRect();
      if (h.height === 0 || (o += 1, a === e)) continue;
      const c = window.getComputedStyle(a), d = parseFloat(c.marginTop || "0") + parseFloat(c.marginBottom || "0");
      s += h.height + d;
    }
    return r && o > 1 && (s += r * (o - 1)), i + s;
  }
  _resizeForIframe(e, t) {
    if (typeof t.height != "number" || !(t.height > 0)) return;
    const i = this._computeChrome(e);
    this.style.height = `${Math.ceil(t.height + i)}px`;
  }
  _resizeToContent() {
    this.style.height && (this.style.height = "");
  }
  _ensureHeader() {
    if (this.querySelector("fig-header[dialog-header]")) return;
    const e = document.createElement("fig-header");
    e.setAttribute("dialog-header", ""), e.setAttribute("data-auto", "");
    const t = document.createElement("h3");
    t.textContent = this.getAttribute("title") || "Dialog";
    const i = document.createElement("fig-tooltip");
    i.setAttribute("text", "Close");
    const s = document.createElement("fig-button");
    s.setAttribute("variant", "ghost"), s.setAttribute("icon", ""), s.setAttribute("aria-label", "Close dialog"), s.setAttribute("close-dialog", ""), s.appendChild(nn("close")), i.appendChild(s), e.appendChild(t), e.appendChild(i), this.prepend(e);
  }
  _addCloseListeners() {
    this.querySelectorAll("fig-button[close-dialog]").forEach((e) => {
      e.hasAttribute("aria-label") || e.setAttribute("aria-label", "Close dialog"), e.removeEventListener("click", this._boundClose), e.addEventListener("click", this._boundClose);
    });
  }
  _syncA11y() {
    if (!this.hasAttribute("aria-label") && !this.hasAttribute("aria-labelledby")) {
      const e = this.querySelector("fig-header[dialog-header] h1, fig-header[dialog-header] h2, fig-header[dialog-header] h3, fig-header[dialog-header] h4, fig-header[dialog-header] h5, fig-header[dialog-header] h6");
      if (e) {
        const t = e.getAttribute("id") || Ss();
        e.setAttribute("id", t), this.setAttribute("aria-labelledby", t);
      }
    }
  }
  _applyPosition() {
    const e = this.getAttribute("position") || "";
    this.style.position = "fixed", this.style.transform = "none", this.style.top = "auto", this.style.bottom = "auto", this.style.left = "auto", this.style.right = "auto", this.style.margin = "0";
    const t = e.includes("top"), i = e.includes("bottom"), s = e.includes("left"), r = e.includes("right"), o = e.includes("center") && !t && !i, a = e.includes("center") && !s && !r;
    t ? this.style.top = `${this._offset}px` : i ? this.style.bottom = `${this._offset}px` : o && (this.style.top = "0", this.style.bottom = "0"), s ? this.style.left = `${this._offset}px` : r ? this.style.right = `${this._offset}px` : a && (this.style.left = "0", this.style.right = "0"), o && a ? this.style.margin = "auto" : o ? (this.style.marginTop = "auto", this.style.marginBottom = "auto") : a && (this.style.marginLeft = "auto", this.style.marginRight = "auto"), this._positionInitialized = !0;
  }
  _setupDragListeners() {
    if (this.drag) {
      this.addEventListener("pointerdown", this._boundPointerDown);
      const e = this.getAttribute("handle"), t = e ? this.querySelector(e) : this.querySelector("fig-header, header");
      t && (t.style.cursor = "grab");
    }
  }
  _removeDragListeners() {
    this.removeEventListener("pointerdown", this._boundPointerDown), document.removeEventListener("pointermove", this._boundPointerMove), document.removeEventListener("pointerup", this._boundPointerUp);
  }
  _isInteractiveElement(e) {
    const t = [
      "input",
      "button",
      "select",
      "textarea",
      "a",
      "label",
      "details",
      "summary",
      '[contenteditable="true"]',
      "[tabindex]"
    ], i = [
      "FIG-HEADER",
      "FIG-DIALOG",
      "FIG-FIELD",
      "FIG-TOOLTIP",
      "FIG-CONTENT",
      "FIG-TABS",
      "FIG-TAB",
      "FIG-POPOVER",
      "FIG-SHIMMER",
      "FIG-LAYER",
      "FIG-FILL-PICKER"
    ], s = (o) => t.some((a) => o.matches?.(a)) || o.tagName?.startsWith("FIG-") && !i.includes(o.tagName);
    if (s(e))
      return !0;
    let r = e.parentElement;
    for (; r && r !== this; ) {
      if (s(r))
        return !0;
      r = r.parentElement;
    }
    return !1;
  }
  _handlePointerDown(e) {
    if (!this.drag || this._isInteractiveElement(e.target))
      return;
    const t = this.getAttribute("handle");
    if (t && t.trim()) {
      const s = this.querySelector(t);
      if (!s || !s.contains(e.target))
        return;
    }
    this._dragPending = !0, this._dragStartPos.x = e.clientX, this._dragStartPos.y = e.clientY;
    const i = this.getBoundingClientRect();
    this._dragOffset.x = e.clientX - i.left, this._dragOffset.y = e.clientY - i.top, document.addEventListener("pointermove", this._boundPointerMove), document.addEventListener("pointerup", this._boundPointerUp);
  }
  _handlePointerMove(e) {
    if (this._dragPending && !this._isDragging) {
      const t = Math.abs(e.clientX - this._dragStartPos.x), i = Math.abs(e.clientY - this._dragStartPos.y);
      if (t > this._dragThreshold || i > this._dragThreshold) {
        this._isDragging = !0, this._dragPending = !1, this.setPointerCapture(e.pointerId), this.style.cursor = "grabbing";
        const s = this.getBoundingClientRect();
        this.style.top = `${s.top}px`, this.style.left = `${s.left}px`, this.style.bottom = "auto", this.style.right = "auto", this.style.margin = "0";
      }
    }
    this._isDragging && (this.style.left = `${e.clientX - this._dragOffset.x}px`, this.style.top = `${e.clientY - this._dragOffset.y}px`, e.preventDefault());
  }
  _handlePointerUp(e) {
    this._isDragging && (this.releasePointerCapture(e.pointerId), this.style.cursor = ""), this._isDragging = !1, this._dragPending = !1, document.removeEventListener("pointermove", this._boundPointerMove), document.removeEventListener("pointerup", this._boundPointerUp), e.preventDefault();
  }
  static get observedAttributes() {
    return [
      "modal",
      "drag",
      "position",
      "handle",
      "title",
      "resizable",
      "closedby",
      "autoresize",
      "aria-label",
      "aria-labelledby"
    ];
  }
  attributeChangedCallback(e, t, i) {
    if (this._figInit(), e === "autoresize" && this.isConnected && this._syncAutoResize(), e === "drag")
      if (this.drag = i !== null && i !== "false", this.drag)
        this._setupDragListeners();
      else {
        this._removeDragListeners();
        const s = this.querySelector("fig-header, header");
        s && (s.style.cursor = "");
      }
    if (e === "position" && this._positionInitialized && this._applyPosition(), e === "modal") {
      const s = this.modal;
      this.modal = i !== null && i !== "false", this.open && s !== this.modal && (this.close(), this.modal ? this.showModal() : this.show());
    }
    if (e === "closedby" && (this.closedby = i || "any"), e === "title") {
      const s = this.querySelector("fig-header[data-auto] h3");
      s && (s.textContent = i || "Dialog"), this._syncA11y();
    }
    (e === "aria-label" || e === "aria-labelledby") && this._syncA11y();
  }
}
F0("fig-dialog", j2, { extends: "dialog" });
let V2 = class extends HTMLDialogElement {
  constructor() {
    super(), this._figInit();
  }
  _figInit() {
    this._figInitialized || (this._figInitialized = !0, this._defaultOffset = 16, this._autoCloseTimer = null, this._boundHandleClose = this.handleClose.bind(this));
  }
  connectedCallback() {
    this._figInit(), this.hasAttribute("theme") || this.setAttribute("theme", "dark"), this.syncLiveRegion(), this.addCloseListeners(), this.applyPosition(), this.hasAttribute("open") && this.getAttribute("open") !== "false" && this.showToast();
  }
  disconnectedCallback() {
    this._figInit(), this.clearAutoClose();
  }
  addCloseListeners() {
    this.querySelectorAll("[close-toast]").forEach((e) => {
      e.hasAttribute("aria-label") || e.setAttribute("aria-label", "Close notification"), e.removeEventListener("click", this._boundHandleClose), e.addEventListener("click", this._boundHandleClose);
    });
  }
  handleClose() {
    this.hideToast();
  }
  applyPosition() {
    this.style.position = "fixed", this.style.margin = "0", this.style.top = "auto", this.style.bottom = `${parseInt(this.getAttribute("offset") ?? this._defaultOffset)}px`, this.style.left = "50%", this.style.right = "auto", this.style.transform = "translateX(-50%)";
  }
  syncLiveRegion() {
    const e = this.getAttribute("live") === "assertive" || this.getAttribute("theme") === "danger";
    this.hasAttribute("role") || this.setAttribute("role", e ? "alert" : "status"), this.hasAttribute("aria-live") || this.setAttribute("aria-live", e ? "assertive" : "polite"), this.hasAttribute("aria-atomic") || this.setAttribute("aria-atomic", "true");
  }
  startAutoClose() {
    this.clearAutoClose();
    const e = parseInt(this.getAttribute("duration") ?? "5000");
    e > 0 && (this._autoCloseTimer = setTimeout(() => this.hideToast(), e));
  }
  clearAutoClose() {
    this._autoCloseTimer && (clearTimeout(this._autoCloseTimer), this._autoCloseTimer = null);
  }
  showToast() {
    this.syncLiveRegion(), this.open || this.show(), this.applyPosition(), this.startAutoClose(), this.dispatchEvent(new CustomEvent("toast-show", { bubbles: !0 }));
  }
  hideToast() {
    this.clearAutoClose(), this.open && this.close(), this.dispatchEvent(new CustomEvent("toast-hide", { bubbles: !0 }));
  }
  static get observedAttributes() {
    return ["duration", "offset", "open", "theme", "live"];
  }
  attributeChangedCallback(e, t, i) {
    this._figInit(), t !== i && this.isConnected && (e === "offset" && this.applyPosition(), e === "open" && (i !== null && i !== "false" ? this.showToast() : this.hideToast()), (e === "theme" || e === "live") && this.syncLiveRegion());
  }
};
F0("fig-toast", V2, { extends: "dialog" });
class Y2 extends HTMLDialogElement {
  constructor() {
    super();
    zt(this, "_anchorObserver", null);
    zt(this, "_contentObserver", null);
    zt(this, "_mutationObserver", null);
    zt(this, "_anchorTrackRAF", null);
    zt(this, "_lastAnchorRect", null);
    zt(this, "_isPopupActive", !1);
    zt(this, "_boundReposition");
    zt(this, "_boundScroll");
    zt(this, "_boundOutsidePointerDown");
    zt(this, "_rafId", null);
    zt(this, "_anchorRef", null);
    zt(this, "_isDragging", !1);
    zt(this, "_dragPending", !1);
    zt(this, "_dragStartPos", { x: 0, y: 0 });
    zt(this, "_dragOffset", { x: 0, y: 0 });
    zt(this, "_dragThreshold", 3);
    zt(this, "_boundPointerDown");
    zt(this, "_boundPointerMove");
    zt(this, "_boundPointerUp");
    zt(this, "_wasDragged", !1);
    zt(this, "_previousFocus", null);
    zt(this, "_boundDocumentKeydown");
    this._boundReposition = this.queueReposition.bind(this), this._boundScroll = (t) => {
      const i = t.target;
      this.open && (!(i instanceof Node) || !this.contains(i)) && this.shouldAutoReposition() && this.queueReposition();
    }, this._boundOutsidePointerDown = this.handleOutsidePointerDown.bind(this), this._boundPointerDown = this.handlePointerDown.bind(this), this._boundPointerMove = this.handlePointerMove.bind(this), this._boundPointerUp = this.handlePointerUp.bind(this), this._boundDocumentKeydown = this.handleDocumentKeydown.bind(this);
  }
  ensureInitialized() {
    typeof this._anchorObserver > "u" && (this._anchorObserver = null), typeof this._contentObserver > "u" && (this._contentObserver = null), typeof this._mutationObserver > "u" && (this._mutationObserver = null), typeof this._anchorTrackRAF > "u" && (this._anchorTrackRAF = null), typeof this._lastAnchorRect > "u" && (this._lastAnchorRect = null), typeof this._isPopupActive > "u" && (this._isPopupActive = !1), typeof this._rafId > "u" && (this._rafId = null), typeof this._anchorRef > "u" && (this._anchorRef = null), typeof this._isDragging > "u" && (this._isDragging = !1), typeof this._dragPending > "u" && (this._dragPending = !1), typeof this._dragStartPos > "u" && (this._dragStartPos = { x: 0, y: 0 }), typeof this._dragOffset > "u" && (this._dragOffset = { x: 0, y: 0 }), typeof this._dragThreshold != "number" && (this._dragThreshold = 3), typeof this._wasDragged > "u" && (this._wasDragged = !1), typeof this._previousFocus > "u" && (this._previousFocus = null), typeof this._boundReposition != "function" && (this._boundReposition = this.queueReposition.bind(this)), typeof this._boundScroll != "function" && (this._boundScroll = (t) => {
      const i = t.target;
      this.open && (!(i instanceof Node) || !this.contains(i)) && this.shouldAutoReposition() && this.queueReposition();
    }), typeof this._boundOutsidePointerDown != "function" && (this._boundOutsidePointerDown = this.handleOutsidePointerDown.bind(this)), typeof this._boundPointerDown != "function" && (this._boundPointerDown = this.handlePointerDown.bind(this)), typeof this._boundPointerMove != "function" && (this._boundPointerMove = this.handlePointerMove.bind(this)), typeof this._boundPointerUp != "function" && (this._boundPointerUp = this.handlePointerUp.bind(this)), typeof this._boundDocumentKeydown != "function" && (this._boundDocumentKeydown = this.handleDocumentKeydown.bind(this));
  }
  static get observedAttributes() {
    return [
      "open",
      "anchor",
      "position",
      "offset",
      "variant",
      "theme",
      "drag",
      "handle",
      "autoresize",
      "viewport-margin"
    ];
  }
  get open() {
    return this.hasAttribute("open") && this.getAttribute("open") !== "false";
  }
  set open(t) {
    if (t === !1 || t === "false" || t === null) {
      if (!this.open) return;
      this.removeAttribute("open");
      return;
    }
    this.open || this.setAttribute("open", "true");
  }
  get anchor() {
    return this._anchorRef ?? this.getAttribute("anchor");
  }
  set anchor(t) {
    t instanceof Element ? this._anchorRef = t : typeof t == "string" ? (this._anchorRef = null, this.setAttribute("anchor", t)) : t && typeof t.getBoundingClientRect == "function" ? this._anchorRef = t : this._anchorRef = null, this.open && this.queueReposition();
  }
  connectedCallback() {
    this.ensureInitialized(), this.getAttribute("variant") === "tooltip" && (this.hasAttribute("position") || this.setAttribute("position", "top center"), this.hasAttribute("offset") || this.setAttribute("offset", "8 8"), this.hasAttribute("viewport-margin") || this.setAttribute("viewport-margin", "8"), this.hasAttribute("theme") || this.setAttribute("theme", "menu")), this.hasAttribute("position") || this.setAttribute("position", "top center"), this.hasAttribute("role") || this.setAttribute(
      "role",
      this.getAttribute("variant") === "tooltip" ? "tooltip" : "dialog"
    ), this.hasAttribute("closedby") || this.setAttribute("closedby", "any"), this.drag = this.hasAttribute("drag") && this.getAttribute("drag") !== "false", this.addEventListener("close", () => {
      this.teardownObservers(), this.hasAttribute("open") && this.removeAttribute("open");
    }), requestAnimationFrame(() => {
      this.setupDragListeners();
    }), this.open ? this.showPopup() : this.hidePopup();
  }
  disconnectedCallback() {
    this.ensureInitialized(), this.teardownObservers(), this.removeDragListeners(), document.removeEventListener(
      "pointerdown",
      this._boundOutsidePointerDown,
      !0
    ), document.removeEventListener("keydown", this._boundDocumentKeydown, !0), this._rafId !== null && (cancelAnimationFrame(this._rafId), this._rafId = null);
  }
  attributeChangedCallback(t, i, s) {
    if (this.ensureInitialized(), i !== s) {
      if (t === "open") {
        if (s === null || s === "false") {
          this.hidePopup();
          return;
        }
        this.showPopup();
        return;
      }
      if (t === "drag") {
        this.drag = s !== null && s !== "false", this.drag ? this.setupDragListeners() : this.removeDragListeners();
        return;
      }
      this.open && (this.queueReposition(), this.setupObservers());
    }
  }
  showPopup() {
    if (this._isPopupActive) {
      this.queueReposition();
      return;
    }
    this.style.position = "fixed", this.style.inset = "auto", this.style.margin = "0", this.style.zIndex = String(q2() + 1), this.captureFocusBeforeOpen();
    const t = this.hasAttribute("popover") && typeof this.showPopover == "function" && !this.matches?.(":popover-open"), i = this.shouldAutoReposition();
    if (i && (this.style.visibility = "hidden"), t)
      try {
        this.showPopover();
      } catch {
      }
    if (!t && !super.open)
      try {
        this.show();
      } catch {
      }
    i && (this.matches?.(":open") || this.matches?.(":popover-open")) && (this.positionPopup(), this.style.visibility = ""), this.setupObservers(), document.addEventListener(
      "pointerdown",
      this._boundOutsidePointerDown,
      !0
    ), document.addEventListener("keydown", this._boundDocumentKeydown, !0), this._wasDragged = !1, this.queueReposition(), this._isPopupActive = !0;
    const s = this.resolveAnchor();
    s?.classList && s.classList.add("has-popup-open");
  }
  hidePopup() {
    const t = this._isPopupActive || this.matches?.(":open") || this.matches?.(":popover-open"), i = this.resolveAnchor();
    if (i?.classList && i.classList.remove("has-popup-open"), this.style.visibility = "", this._isPopupActive = !1, this._wasDragged = !1, this.teardownObservers(), document.removeEventListener(
      "pointerdown",
      this._boundOutsidePointerDown,
      !0
    ), document.removeEventListener("keydown", this._boundDocumentKeydown, !0), this.hasAttribute("popover") && typeof this.hidePopover == "function" && this.matches?.(":popover-open"))
      try {
        this.hidePopover();
      } catch {
      }
    if (this.matches?.(":open"))
      try {
        this.close();
      } catch {
      }
    t && this.restoreFocusAfterClose();
  }
  shouldRestoreFocus() {
    return this.getAttribute("variant") !== "tooltip";
  }
  captureFocusBeforeOpen() {
    if (!this.shouldRestoreFocus()) return;
    const t = document.activeElement;
    this._previousFocus = t instanceof HTMLElement && t !== document.body && !this.contains(t) ? t : null;
  }
  restoreFocusAfterClose() {
    if (!this.shouldRestoreFocus()) {
      this._previousFocus = null;
      return;
    }
    const t = this.resolveAnchor(), i = this._previousFocus?.isConnected ? this._previousFocus : t instanceof HTMLElement ? t : null;
    if (this._previousFocus = null, !i?.isConnected) return;
    const s = document.activeElement;
    s && s !== document.body && !this.contains(s) || requestAnimationFrame(() => i.focus?.());
  }
  get autoresize() {
    const t = this.getAttribute("autoresize");
    return t === null || t !== "false";
  }
  set autoresize(t) {
    t || t === "" ? this.setAttribute("autoresize", t === !0 ? "" : t) : this.removeAttribute("autoresize");
  }
  setupObservers() {
    this.teardownObservers();
    const t = this.resolveAnchor();
    t instanceof Element && "ResizeObserver" in window && (this._anchorObserver = new ResizeObserver(this._boundReposition), this._anchorObserver.observe(t)), this.autoresize && ("ResizeObserver" in window && (this._contentObserver = new ResizeObserver(this._boundReposition), this._contentObserver.observe(this)), this._mutationObserver = new MutationObserver(this._boundReposition), this._mutationObserver.observe(this, {
      childList: !0,
      subtree: !0,
      characterData: !0
    })), window.addEventListener("resize", this._boundReposition), window.addEventListener("scroll", this._boundScroll, {
      capture: !0,
      passive: !0
    }), this.startAnchorTracking();
  }
  teardownObservers() {
    this._anchorObserver && (this._anchorObserver.disconnect(), this._anchorObserver = null), this._contentObserver && (this._contentObserver.disconnect(), this._contentObserver = null), this._mutationObserver && (this._mutationObserver.disconnect(), this._mutationObserver = null), window.removeEventListener("resize", this._boundReposition), window.removeEventListener("scroll", this._boundScroll, {
      capture: !0,
      passive: !0
    }), this.stopAnchorTracking();
  }
  readRectSnapshot(t) {
    if (!t) return null;
    const i = t.getBoundingClientRect();
    return {
      x: i.x,
      y: i.y,
      width: i.width,
      height: i.height
    };
  }
  hasRectChanged(t, i, s = 0.25) {
    return !t && !i ? !1 : !t || !i ? !0 : Math.abs(t.x - i.x) > s || Math.abs(t.y - i.y) > s || Math.abs(t.width - i.width) > s || Math.abs(t.height - i.height) > s;
  }
  startAnchorTracking() {
    if (this.stopAnchorTracking(), !this.open) return;
    const t = () => {
      if (!this.open) {
        this._anchorTrackRAF = null;
        return;
      }
      const i = this.resolveAnchor(), s = this.readRectSnapshot(i), r = this.shouldAutoReposition();
      r && this.hasRectChanged(this._lastAnchorRect, s) ? (this._lastAnchorRect = s, this.queueReposition()) : r || (this._lastAnchorRect = s), this._anchorTrackRAF = requestAnimationFrame(t);
    };
    this._lastAnchorRect = this.readRectSnapshot(this.resolveAnchor()), this._anchorTrackRAF = requestAnimationFrame(t);
  }
  stopAnchorTracking() {
    this._anchorTrackRAF !== null && (cancelAnimationFrame(this._anchorTrackRAF), this._anchorTrackRAF = null), this._lastAnchorRect = null;
  }
  handleOutsidePointerDown(t) {
    if (!this.open || !super.open) return;
    const i = this.getAttribute("closedby");
    if (i === "none" || i === "closerequest") return;
    const s = t.target;
    if (!(s instanceof Node) || this.contains(s)) return;
    const r = this.resolveAnchor();
    r?.contains && r.contains(s) || this.isInsideDescendantPopup(s) || (this.open = !1);
  }
  handleDocumentKeydown(t) {
    if (t.key !== "Escape" || t.defaultPrevented || !this.open || this.getAttribute("role") === "menu" || this.getAttribute("closedby") === "none") return;
    const r = Array.from(
      document.querySelectorAll('dialog[is="fig-popup"][open]')
    ).filter((o) => o.open).map((o) => ({
      popup: o,
      z: Number.parseInt(getComputedStyle(o).zIndex || "0", 10) || 0
    })).sort((o, a) => o.z - a.z).at(-1)?.popup;
    r && r !== this || (t.preventDefault(), this.open = !1);
  }
  isInsideDescendantPopup(t) {
    const i = t.closest?.('dialog[is="fig-popup"]');
    if (!i || i === this) return !1;
    let s = i;
    const r = /* @__PURE__ */ new Set();
    for (; s && !r.has(s); ) {
      r.add(s);
      const o = s.anchor;
      if (!(o instanceof Element)) break;
      if (this.contains(o)) return !0;
      s = o.closest?.('dialog[is="fig-popup"]');
    }
    return !1;
  }
  // ---- Drag support ----
  setupDragListeners() {
    this.drag && this.addEventListener("pointerdown", this._boundPointerDown);
  }
  removeDragListeners() {
    this.removeEventListener("pointerdown", this._boundPointerDown), document.removeEventListener("pointermove", this._boundPointerMove), document.removeEventListener("pointerup", this._boundPointerUp);
  }
  isInteractiveElement(t) {
    const i = [
      "input",
      "button",
      "select",
      "textarea",
      "a",
      "label",
      "details",
      "summary",
      '[contenteditable="true"]',
      "[tabindex]"
    ], s = [
      "FIG-HEADER",
      "FIG-DIALOG",
      "FIG-POPUP",
      "FIG-FIELD",
      "FIG-TOOLTIP",
      "FIG-CONTENT",
      "FIG-TABS",
      "FIG-TAB",
      "FIG-POPOVER",
      "FIG-SHIMMER",
      "FIG-LAYER",
      "FIG-FILL-PICKER"
    ], r = (a) => i.some((h) => a.matches?.(h)) || a.tagName?.startsWith("FIG-") && !s.includes(a.tagName);
    if (r(t)) return !0;
    let o = t.parentElement;
    for (; o && o !== this; ) {
      if (r(o)) return !0;
      o = o.parentElement;
    }
    return !1;
  }
  handlePointerDown(t) {
    if (!this.drag || this.isInteractiveElement(t.target)) return;
    const i = this.getAttribute("handle");
    if (i && i.trim()) {
      const r = this.querySelector(i);
      if (!r || !r.contains(t.target)) return;
    }
    this._dragPending = !0, this._dragStartPos.x = t.clientX, this._dragStartPos.y = t.clientY;
    const s = this.getBoundingClientRect();
    this._dragOffset.x = t.clientX - s.left, this._dragOffset.y = t.clientY - s.top, document.addEventListener("pointermove", this._boundPointerMove), document.addEventListener("pointerup", this._boundPointerUp);
  }
  handlePointerMove(t) {
    if (this._dragPending && !this._isDragging) {
      const i = Math.abs(t.clientX - this._dragStartPos.x), s = Math.abs(t.clientY - this._dragStartPos.y);
      if (i > this._dragThreshold || s > this._dragThreshold) {
        this._isDragging = !0, this._dragPending = !1, this._wasDragged = !0, this.setPointerCapture(t.pointerId), this.style.cursor = "grabbing";
        const r = this.getBoundingClientRect();
        this.style.top = `${r.top}px`, this.style.left = `${r.left}px`, this.style.bottom = "auto", this.style.right = "auto", this.style.margin = "0";
      }
    }
    this._isDragging && (this.style.left = `${t.clientX - this._dragOffset.x}px`, this.style.top = `${t.clientY - this._dragOffset.y}px`, t.preventDefault());
  }
  handlePointerUp(t) {
    this._isDragging && (this.releasePointerCapture(t.pointerId), this.style.cursor = ""), this._isDragging = !1, this._dragPending = !1, document.removeEventListener("pointermove", this._boundPointerMove), document.removeEventListener("pointerup", this._boundPointerUp), t.preventDefault();
  }
  // ---- Anchor resolution ----
  resolveAnchor() {
    if (this._anchorRef) return this._anchorRef;
    const t = this.getAttribute("anchor");
    if (!t) return null;
    const i = this.parentElement;
    if (i?.querySelector) {
      const s = i.querySelector(t);
      if (s && !this.contains(s)) return s;
    }
    return document.querySelector(t);
  }
  parsePosition() {
    const i = (this.getAttribute("position") || "top center").trim().toLowerCase().split(/\s+/).filter(Boolean), s = /* @__PURE__ */ new Set(["top", "center", "bottom"]), r = /* @__PURE__ */ new Set(["left", "center", "right"]);
    let o = "top", a = "center", h = null;
    if (i.length >= 2)
      return s.has(i[0]) && (o = i[0]), r.has(i[1]) && (a = i[1]), { vertical: o, horizontal: a, shorthand: h };
    if (i.length === 1) {
      const c = i[0];
      c === "top" || c === "bottom" ? (o = c, h = c) : c === "left" || c === "right" ? (a = c, h = c) : c === "center" && (o = "center", a = "center");
    }
    return { vertical: o, horizontal: a, shorthand: h };
  }
  normalizeOffsetToken(t, i = "0px") {
    if (!t) return i;
    const s = t.trim();
    return s ? /^-?\d+(\.\d+)?$/.test(s) ? `${s}px` : s : i;
  }
  measureLengthPx(t, i = "x") {
    if (!t) return 0;
    const s = this.normalizeOffsetToken(t, "0px");
    if (s.endsWith("px")) {
      const a = parseFloat(s);
      return Number.isFinite(a) ? a : 0;
    }
    const r = document.createElement("div");
    r.style.position = "fixed", r.style.visibility = "hidden", r.style.pointerEvents = "none", r.style.left = "0", r.style.top = "0", r.style.margin = "0", r.style.padding = "0", r.style.border = "0", i === "x" ? (r.style.width = s, r.style.height = "0") : (r.style.height = s, r.style.width = "0"), document.body.appendChild(r);
    const o = r.getBoundingClientRect();
    return r.remove(), i === "x" ? o.width : o.height;
  }
  parseOffset() {
    const i = (this.getAttribute("offset") || "0 0").trim().split(/\s+/).filter(Boolean), s = this.normalizeOffsetToken(i[0], "0px"), r = this.normalizeOffsetToken(i[1], "0px");
    return {
      xToken: s,
      yToken: r,
      xPx: this.measureLengthPx(s, "x"),
      yPx: this.measureLengthPx(r, "y")
    };
  }
  parseViewportMargins() {
    const i = (this.getAttribute("viewport-margin") || "8").trim().split(/\s+/).map(Number).filter((r) => !Number.isNaN(r)), s = 8;
    return i.length === 0 ? { top: s, right: s, bottom: s, left: s } : i.length === 1 ? {
      top: i[0],
      right: i[0],
      bottom: i[0],
      left: i[0]
    } : i.length === 2 ? {
      top: i[0],
      right: i[1],
      bottom: i[0],
      left: i[1]
    } : i.length === 3 ? {
      top: i[0],
      right: i[1],
      bottom: i[2],
      left: i[1]
    } : {
      top: i[0],
      right: i[1],
      bottom: i[2],
      left: i[3]
    };
  }
  getPlacementCandidates(t, i, s) {
    const r = {
      top: "bottom",
      bottom: "top",
      left: "right",
      right: "left",
      center: "center"
    };
    if (s) {
      const a = s === "left" || s === "right" ? ["top", "bottom"] : ["left", "right"];
      return [
        { v: t, h: i, s },
        { v: t, h: i, s: r[s] },
        { v: t, h: i, s: a[0] },
        { v: t, h: i, s: a[1] }
      ];
    }
    return t === "center" ? [
      { v: "center", h: i, s: null },
      { v: "center", h: r[i], s: null },
      { v: "top", h: i, s: null },
      { v: "bottom", h: i, s: null },
      { v: "top", h: r[i], s: null },
      { v: "bottom", h: r[i], s: null }
    ] : i === "center" ? [
      { v: t, h: "center", s: null },
      { v: r[t], h: "center", s: null },
      { v: t, h: "left", s: null },
      { v: t, h: "right", s: null },
      { v: r[t], h: "left", s: null },
      { v: r[t], h: "right", s: null }
    ] : [
      { v: t, h: i, s: null },
      { v: r[t], h: i, s: null },
      { v: t, h: r[i], s: null },
      { v: r[t], h: r[i], s: null }
    ];
  }
  computeCoords(t, i, s, r, o, a) {
    let h, c;
    return a === "left" || a === "right" ? (c = a === "left" ? t.left - i.width - o.xPx : t.right + o.xPx, h = t.top, { top: h, left: c }) : a === "top" || a === "bottom" ? (h = a === "top" ? t.top - i.height - o.yPx : t.bottom + o.yPx, c = t.left, { top: h, left: c }) : (s === "top" ? h = t.top - i.height - o.yPx : s === "bottom" ? h = t.bottom + o.yPx : h = t.top + (t.height - i.height) / 2, s === "center" ? r === "left" ? c = t.left - i.width - o.xPx : r === "right" ? c = t.right + o.xPx : c = t.left + (t.width - i.width) / 2 : r === "left" ? c = t.left + o.xPx : r === "right" ? c = t.right - i.width - o.xPx : c = t.left + (t.width - i.width) / 2, { top: h, left: c });
  }
  oppositeSide(t) {
    return {
      top: "bottom",
      bottom: "top",
      left: "right",
      right: "left"
    }[t] || "bottom";
  }
  getPlacementSide(t, i, s) {
    return s === "top" ? "top" : s === "bottom" ? "bottom" : s === "left" ? "left" : s === "right" ? "right" : t !== "center" ? t : i !== "center" ? i : "top";
  }
  lengthToPx(t, i = 0) {
    const s = getComputedStyle(this), r = String(t || "").trim(), o = parseFloat(r);
    return Number.isFinite(o) ? r.endsWith("rem") ? o * parseFloat(getComputedStyle(document.documentElement).fontSize) : r.endsWith("em") ? o * parseFloat(s.fontSize) : o : i;
  }
  radiusForSide(t) {
    const i = getComputedStyle(this), s = (r) => this.lengthToPx(r, 0);
    return t === "top" ? Math.max(
      s(i.borderTopLeftRadius),
      s(i.borderTopRightRadius)
    ) : t === "bottom" ? Math.max(
      s(i.borderBottomLeftRadius),
      s(i.borderBottomRightRadius)
    ) : t === "left" ? Math.max(
      s(i.borderTopLeftRadius),
      s(i.borderBottomLeftRadius)
    ) : t === "right" ? Math.max(
      s(i.borderTopRightRadius),
      s(i.borderBottomRightRadius)
    ) : 0;
  }
  getBeakEdgeInset(t) {
    const i = this.lengthToPx(
      getComputedStyle(this).getPropertyValue("--fig-popup-beak-width"),
      16
    );
    return Math.max(10, this.radiusForSide(t) + i / 2);
  }
  tracksAnchorBeak() {
    const t = this.getAttribute("variant");
    return t === "popover" || t === "tooltip";
  }
  getViewportBounds(t) {
    const i = window.visualViewport, s = i?.width ?? window.innerWidth, r = i?.height ?? window.innerHeight, o = i?.offsetLeft ?? 0, a = i?.offsetTop ?? 0;
    return {
      minLeft: o + t.left,
      minTop: a + t.top,
      maxRight: o + s - t.right,
      maxBottom: a + r - t.bottom
    };
  }
  clampToViewport(t, i, s) {
    const r = this.getViewportBounds(s), o = r.maxRight - i.width, a = r.maxBottom - i.height;
    return {
      left: Math.min(o, Math.max(r.minLeft, t.left)),
      top: Math.min(a, Math.max(r.minTop, t.top))
    };
  }
  resolveCoordsAtViewport(t, i, s, r, o) {
    let { left: a, top: h } = this.clampToViewport(s, i, o);
    if (!t || !this.tracksAnchorBeak())
      return { left: a, top: h };
    const c = this.oppositeSide(r), d = this.getViewportBounds(o), f = d.maxRight - i.width, p = d.minLeft, m = d.maxBottom - i.height, b = d.minTop;
    if (c === "top" || c === "bottom") {
      const v = this.getBeakEdgeInset(c), y = t.left + t.width / 2, x = y - a;
      x < v ? a = y - v : x > i.width - v && (a = y - (i.width - v)), a = Math.min(f, Math.max(p, a));
    } else if (c === "left" || c === "right") {
      const v = this.getBeakEdgeInset(c), y = t.top + t.height / 2, x = y - h;
      x < v ? h = y - v : x > i.height - v && (h = y - (i.height - v)), h = Math.min(m, Math.max(b, h));
    }
    return { left: a, top: h };
  }
  canPointAtAnchor(t, i, s, r, o) {
    if (!t || !this.tracksAnchorBeak()) return !0;
    const a = this.oppositeSide(o), h = this.getBeakEdgeInset(a);
    if (a === "top" || a === "bottom") {
      const d = t.left + t.width / 2 - s;
      return d >= h - 0.5 && d <= i.width - h + 0.5;
    }
    const c = t.top + t.height / 2 - r;
    return c >= h - 0.5 && c <= i.height - h + 0.5;
  }
  updatePopoverBeak(t, i, s, r, o) {
    if (!this.tracksAnchorBeak() || !t) {
      this.style.removeProperty("--fig-popup-beak-offset"), this.removeAttribute("data-beak-side");
      return;
    }
    const a = this.oppositeSide(o);
    this.setAttribute("data-beak-side", a);
    const h = t.left + t.width / 2, c = t.top + t.height / 2, d = this.getBoundingClientRect(), f = d.width > 0 && d.height > 0 ? d : i, p = f.left, m = f.top, b = this.getBeakEdgeInset(a);
    let v;
    if (a === "top" || a === "bottom") {
      v = h - p;
      const y = b, x = Math.max(y, f.width - b);
      v = Math.min(x, Math.max(y, v));
    } else {
      v = c - m;
      const y = b, x = Math.max(y, f.height - b);
      v = Math.min(x, Math.max(y, v));
    }
    this.style.setProperty("--fig-popup-beak-offset", `${v}px`);
  }
  overflowScore(t, i, s) {
    const r = this.getViewportBounds(s), o = t.left + i.width, a = t.top + i.height, h = Math.max(0, r.minLeft - t.left), c = Math.max(0, r.minTop - t.top), d = Math.max(0, o - r.maxRight), f = Math.max(0, a - r.maxBottom);
    return h + c + d + f;
  }
  fits(t, i, s) {
    return this.overflowScore(t, i, s) === 0;
  }
  clamp(t, i, s, r = null, o = "top") {
    return r ? this.resolveCoordsAtViewport(
      r,
      i,
      t,
      o,
      s
    ) : this.clampToViewport(t, i, s);
  }
  primaryAxisOverflowPenalty(t, i, s, r) {
    const o = this.getViewportBounds(s);
    let a = 0;
    return r === "top" ? a = Math.max(0, o.minTop - t.top) : r === "bottom" ? a = Math.max(0, t.top + i.height - o.maxBottom) : r === "left" ? a = Math.max(0, o.minLeft - t.left) : r === "right" && (a = Math.max(0, t.left + i.width - o.maxRight)), a > 0 ? 1e3 + a : 0;
  }
  placementScore(t, i, s, r, o) {
    const a = this.resolveCoordsAtViewport(
      t,
      i,
      s,
      r,
      o
    );
    let h = this.overflowScore(a, i, o);
    return h += this.primaryAxisOverflowPenalty(
      s,
      i,
      o,
      r
    ), t && !this.canPointAtAnchor(
      t,
      i,
      a.left,
      a.top,
      r
    ) && (h += 1e4), { score: h, resolved: a };
  }
  applyPopupPosition(t, i, s, r, o) {
    const a = this.resolveCoordsAtViewport(
      t,
      i,
      s,
      r,
      o
    );
    this.style.left = `${a.left}px`, this.style.top = `${a.top}px`, this.updatePopoverBeak(
      t,
      i,
      a.left,
      a.top,
      r
    );
  }
  positionPopup() {
    if (!this.open) return;
    const t = this.getBoundingClientRect(), i = this.parseOffset(), { vertical: s, horizontal: r, shorthand: o } = this.parsePosition(), a = this.resolveAnchor(), h = this.parseViewportMargins();
    if (!a) {
      this.updatePopoverBeak(null, t, 0, 0, "top");
      const b = this.getViewportBounds(h), v = {
        left: b.minLeft + (b.maxRight - b.minLeft - t.width) / 2,
        top: b.minTop + (b.maxBottom - b.minTop - t.height) / 2
      }, y = this.clampToViewport(v, t, h);
      this.style.left = `${y.left}px`, this.style.top = `${y.top}px`;
      return;
    }
    const c = a.getBoundingClientRect(), d = this.getPlacementCandidates(
      s,
      r,
      o
    );
    let f = null, p = "top", m = Number.POSITIVE_INFINITY;
    for (const { v: b, h: v, s: y } of d) {
      const x = this.computeCoords(c, t, b, v, i, y), k = this.getPlacementSide(b, v, y), { score: A, resolved: I } = this.placementScore(
        c,
        t,
        x,
        k,
        h
      );
      if (y) {
        const C = this.getViewportBounds(h);
        if ((y === "left" || y === "right" ? x.left >= C.minLeft && x.left + t.width <= C.maxRight : x.top >= C.minTop && x.top + t.height <= C.maxBottom) && A < 1e4) {
          this.applyPopupPosition(
            c,
            t,
            x,
            k,
            h
          );
          return;
        }
      } else if (A === 0) {
        this.applyPopupPosition(
          c,
          t,
          x,
          k,
          h
        );
        return;
      }
      A < m && (m = A, f = I, p = k);
    }
    this.applyPopupPosition(
      c,
      t,
      f || { left: 0, top: 0 },
      p,
      h
    );
  }
  queueReposition() {
    !this.open || !this.isPopupDisplayed() || !this.shouldAutoReposition() || this._rafId === null && (this._rafId = requestAnimationFrame(() => {
      this._rafId = null, this.positionPopup();
    }));
  }
  shouldAutoReposition() {
    return this.drag && this._wasDragged ? !this.resolveAnchor() : !0;
  }
  isPopupDisplayed() {
    return !!(this._isPopupActive || this.matches?.(":open") || this.matches?.(":popover-open"));
  }
}
F0("fig-popup", Y2, { extends: "dialog" });
var Ms, dh;
class W2 extends HTMLElement {
  constructor() {
    super();
    O(this, Ms);
    O(this, dh);
    this.content = null, g(this, Ms, !1), g(this, dh, this.handleClick.bind(this));
  }
  connectedCallback() {
    this.setAttribute("label", this.innerText), this.setAttribute("role", "tab"), this.hasAttribute("tabindex") || this.setAttribute("tabindex", "-1"), this.addEventListener("click", l(this, dh)), tn(this, () => {
      if (typeof this.getAttribute("content") == "string" && (this.content = document.querySelector(this.getAttribute("content")), this.content)) {
        const t = this.getAttribute("id") || Ss(), i = this.content.getAttribute("id") || Ss();
        this.setAttribute("id", t), this.content.setAttribute("id", i), this.setAttribute("aria-controls", i), this.content.setAttribute("role", "tabpanel"), this.content.setAttribute("aria-labelledby", t), l(this, Ms) ? (this.content.style.display = "block", this.setAttribute("aria-selected", "true")) : (this.content.style.display = "none", this.setAttribute("aria-selected", "false"));
      }
    });
  }
  get selected() {
    return l(this, Ms);
  }
  set selected(t) {
    this.setAttribute("selected", t ? "true" : "false");
  }
  disconnectedCallback() {
    this.removeEventListener("click", l(this, dh));
  }
  handleClick() {
    this.hasAttribute("disabled") || (this.selected = !0, this.content && (this.content.style.display = "block"));
  }
  static get observedAttributes() {
    return ["selected", "disabled"];
  }
  attributeChangedCallback(t, i, s) {
    t === "selected" && (g(this, Ms, s !== null && s !== "false"), this.setAttribute("aria-selected", l(this, Ms) ? "true" : "false"), this.setAttribute("tabindex", l(this, Ms) ? "0" : "-1"), this?.content && (this.content.style.display = l(this, Ms) ? "block" : "none")), t === "disabled" && (s !== null && s !== "false" ? (this.setAttribute("aria-disabled", "true"), this.setAttribute("tabindex", "-1")) : (this.removeAttribute("aria-disabled"), this.setAttribute("tabindex", l(this, Ms) ? "0" : "-1")));
  }
}
Ms = new WeakMap(), dh = new WeakMap();
customElements.define("fig-tab", W2);
var fh, ph, Ku, Wr, Gr, wn, Sn, yl, pt, lb, Qf, _o, wa, ab, Sa, Aw, $w, Cw, hb, Pw, cb, Lc, ub;
class G2 extends HTMLElement {
  constructor() {
    super();
    O(this, pt);
    O(this, fh);
    O(this, ph);
    O(this, Ku, u(this, pt, Sa).bind(this));
    O(this, Wr, null);
    O(this, Gr, null);
    O(this, wn, null);
    O(this, Sn, null);
    O(this, yl, !1);
    g(this, fh, this.handleClick.bind(this)), g(this, ph, u(this, pt, Pw).bind(this));
  }
  static get observedAttributes() {
    return ["value", "name", "disabled"];
  }
  connectedCallback() {
    this.name = this.getAttribute("name") || "tabs", this.setAttribute("role", "tablist"), this.shadowRoot && this.shadowRoot.replaceChildren(), u(this, pt, ab).call(this), this.addEventListener("click", l(this, fh)), this.addEventListener("keydown", l(this, ph)), this.addEventListener("scroll", l(this, Ku)), u(this, pt, hb).call(this), u(this, pt, $w).call(this), u(this, pt, Aw).call(this), tn(this, () => {
      const t = this.getAttribute("value");
      t && u(this, pt, ub).call(this, t), this.hasAttribute("disabled") && u(this, pt, lb).call(this, !0), u(this, pt, _o).call(this), u(this, pt, Sa).call(this), u(this, pt, wa).call(this, void 0, "auto");
    });
  }
  disconnectedCallback() {
    this.removeEventListener("click", l(this, fh)), this.removeEventListener("keydown", l(this, ph)), this.removeEventListener("scroll", l(this, Ku)), l(this, Wr)?.disconnect(), g(this, Wr, null), l(this, Gr)?.disconnect(), g(this, Gr, null), u(this, pt, Cw).call(this);
  }
  get value() {
    return u(this, pt, Lc).call(this, this.selectedTab);
  }
  set value(t) {
    this.setAttribute("value", t);
  }
  attributeChangedCallback(t, i, s) {
    switch (t) {
      case "value":
        s !== i && u(this, pt, ub).call(this, s);
        break;
      case "disabled":
        u(this, pt, lb).call(this, s !== null && s !== "false");
        break;
    }
  }
  handleClick(t) {
    if (this.hasAttribute("disabled")) return;
    const i = t.target.closest("fig-tab");
    if (!i || !this.contains(i)) return;
    const s = this.selectedTab, r = this.value, o = this.querySelectorAll("fig-tab");
    for (const h of o)
      h === i ? (this.selectedTab = h, h.setAttribute("selected", "true")) : h.removeAttribute("selected");
    const a = u(this, pt, Lc).call(this, i);
    a ? this.setAttribute("value", a) : this.removeAttribute("value"), u(this, pt, _o).call(this), u(this, pt, wa).call(this, i), (s !== i || r !== this.value) && u(this, pt, cb).call(this);
  }
}
fh = new WeakMap(), ph = new WeakMap(), Ku = new WeakMap(), Wr = new WeakMap(), Gr = new WeakMap(), wn = new WeakMap(), Sn = new WeakMap(), yl = new WeakMap(), pt = new WeakSet(), lb = function(t) {
  this.querySelectorAll("fig-tab").forEach((s) => {
    t ? (s.setAttribute("disabled", ""), s.setAttribute("aria-disabled", "true"), s.setAttribute("tabindex", "-1")) : (s.removeAttribute("disabled"), s.removeAttribute("aria-disabled"));
  }), u(this, pt, _o).call(this);
}, Qf = function() {
  return Array.from(this.querySelectorAll("fig-tab")).filter(
    (t) => !t.hasAttribute("disabled") || t.getAttribute("disabled") === "false"
  );
}, _o = function() {
  const t = Array.from(this.querySelectorAll("fig-tab")), i = t.find((s) => s.hasAttribute("selected")) || u(this, pt, Qf).call(this)[0];
  t.forEach((s) => {
    const r = s.hasAttribute("disabled") && s.getAttribute("disabled") !== "false";
    s.setAttribute("tabindex", !r && s === i ? "0" : "-1");
  });
}, wa = function(t = this.selectedTab, i = "smooth") {
  const s = t || this.querySelector('fig-tab[selected]:not([selected="false"])') || u(this, pt, Qf).call(this)[0];
  s && requestAnimationFrame(() => {
    if (!this.isConnected || !s.isConnected || !(this.scrollWidth > this.clientWidth)) return;
    const o = this.getBoundingClientRect(), a = s.getBoundingClientRect(), h = a.left - o.left + this.scrollLeft + a.width / 2;
    this.scrollTo({
      left: h - this.clientWidth / 2,
      behavior: i
    }), u(this, pt, Sa).call(this);
  });
}, ab = function() {
  if (l(this, yl)) return;
  const t = this.querySelector(":scope > [data-fig-tabs-scroll]");
  if (t) {
    g(this, yl, !0);
    try {
      const i = Array.from(t.childNodes);
      t.replaceWith(...i);
    } finally {
      g(this, yl, !1);
    }
  }
}, Sa = function() {
  Hx(this, this, "x");
}, Aw = function() {
  l(this, Gr)?.disconnect(), g(this, Gr, new ResizeObserver(() => u(this, pt, Sa).call(this))), l(this, Gr).observe(this);
}, $w = function() {
  l(this, Wr)?.disconnect(), g(this, Wr, new MutationObserver(() => {
    l(this, yl) || (u(this, pt, ab).call(this), u(this, pt, hb).call(this), u(this, pt, _o).call(this), requestAnimationFrame(() => {
      u(this, pt, Sa).call(this), u(this, pt, wa).call(this);
    }));
  })), l(this, Wr).observe(this, { childList: !0, subtree: !1 });
}, Cw = function() {
  l(this, wn)?.remove(), l(this, Sn)?.remove(), g(this, wn, null), g(this, Sn, null), this.classList.remove("overflow-start", "overflow-end");
}, hb = function() {
  if (l(this, wn) && l(this, Sn) && this.contains(l(this, wn)) && this.contains(l(this, Sn)))
    return;
  l(this, wn)?.remove(), l(this, Sn)?.remove();
  const t = Ux({
    owner: "tabs",
    onStart: () => Wm(this, "x", -1),
    onEnd: () => Wm(this, "x", 1)
  });
  g(this, wn, t.start), g(this, Sn, t.end), this.prepend(l(this, wn)), this.append(l(this, Sn));
}, Pw = function(t) {
  const i = u(this, pt, Qf).call(this);
  if (!i.length) return;
  const s = i.findIndex((o) => o.hasAttribute("selected"));
  let r = s >= 0 ? s : 0;
  switch (t.key) {
    case "ArrowLeft":
    case "ArrowUp":
      t.preventDefault(), r = s > 0 ? s - 1 : i.length - 1;
      break;
    case "ArrowRight":
    case "ArrowDown":
      t.preventDefault(), r = s < i.length - 1 ? s + 1 : 0;
      break;
    case "Home":
      t.preventDefault(), r = 0;
      break;
    case "End":
      t.preventDefault(), r = i.length - 1;
      break;
    default:
      return;
  }
  if (r !== s && i[r]) {
    this.querySelectorAll("fig-tab").forEach((a) => a.removeAttribute("selected")), this.selectedTab = i[r], i[r].setAttribute("selected", "true");
    const o = u(this, pt, Lc).call(this, i[r]);
    o ? this.setAttribute("value", o) : this.removeAttribute("value"), i[r].focus(), u(this, pt, _o).call(this), u(this, pt, wa).call(this, i[r]), u(this, pt, cb).call(this);
  }
}, cb = function() {
  const t = this.value;
  this.dispatchEvent(
    new CustomEvent("input", { detail: t, bubbles: !0 })
  ), this.dispatchEvent(
    new CustomEvent("change", { detail: t, bubbles: !0 })
  );
}, Lc = function(t) {
  if (!t) return "";
  const i = t.getAttribute("value");
  return i !== null ? i : t.textContent?.trim() || "";
}, ub = function(t) {
  const i = this.querySelectorAll("fig-tab");
  for (const s of i)
    u(this, pt, Lc).call(this, s) === t ? (this.selectedTab = s, s.setAttribute("selected", "true")) : s.removeAttribute("selected");
  u(this, pt, _o).call(this), u(this, pt, wa).call(this, this.selectedTab);
};
customElements.define("fig-tabs", G2);
var gh, mh, bh, Oh, Tf;
class U2 extends HTMLElement {
  constructor() {
    super();
    O(this, Oh);
    O(this, gh);
    O(this, mh);
    O(this, bh);
    g(this, bh, this.handleClick.bind(this));
  }
  connectedCallback() {
    this.hasAttribute("role") || this.setAttribute("role", "radio"), this.hasAttribute("tabindex") || this.setAttribute("tabindex", "-1"), u(this, Oh, Tf).call(this), this.addEventListener("click", l(this, bh));
  }
  disconnectedCallback() {
    this.removeEventListener("click", l(this, bh));
  }
  handleClick() {
    const t = this.closest("fig-segmented-control");
    t && t.hasAttribute("disabled") && t.getAttribute("disabled") !== "false" || this.setAttribute("selected", "true");
  }
  get value() {
    return l(this, gh);
  }
  set value(t) {
    g(this, gh, t), this.setAttribute("value", t);
  }
  get selected() {
    return l(this, mh);
  }
  set selected(t) {
    g(this, mh, t), this.setAttribute("selected", t);
  }
  static get observedAttributes() {
    return ["selected", "value", "disabled"];
  }
  attributeChangedCallback(t, i, s) {
    switch (t) {
      case "value":
        g(this, gh, s);
        break;
      case "selected":
        g(this, mh, s), u(this, Oh, Tf).call(this);
        break;
      case "disabled":
        u(this, Oh, Tf).call(this);
        break;
    }
  }
}
gh = new WeakMap(), mh = new WeakMap(), bh = new WeakMap(), Oh = new WeakSet(), Tf = function() {
  const t = this.hasAttribute("selected") && this.getAttribute("selected") !== "false", i = this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false";
  this.setAttribute("aria-checked", t ? "true" : "false"), i ? (this.setAttribute("aria-disabled", "true"), this.setAttribute("tabindex", "-1")) : (this.removeAttribute("aria-disabled"), this.setAttribute("tabindex", t ? "0" : "-1"));
};
customElements.define("fig-segment", U2);
var tr, Ju, td, Ur, Is, er, Hr, kn, ft, Qw, db, fb, Tw, Ef, Lf, Ew, Lw, pb, Mr, Mw, Iw, Mf, If, Rw, Rf;
class H2 extends HTMLElement {
  constructor() {
    super();
    O(this, ft);
    O(this, tr, null);
    O(this, Ju, this.handleClick.bind(this));
    O(this, td, u(this, ft, Ew).bind(this));
    O(this, Ur, null);
    O(this, Is, null);
    O(this, er, 0);
    O(this, Hr, !1);
    O(this, kn, !1);
  }
  static get observedAttributes() {
    return ["disabled", "value", "animated", "sizing"];
  }
  connectedCallback() {
    this.name = this.getAttribute("name") || "segmented-control", this.hasAttribute("role") || this.setAttribute("role", "radiogroup"), this.addEventListener("click", l(this, Ju)), this.addEventListener("keydown", l(this, td)), u(this, ft, Rf).call(this, this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false"), u(this, ft, Rw).call(this), u(this, ft, Iw).call(this), tn(this, () => {
      u(this, ft, If).call(this, { enforceFallback: !0 }), u(this, ft, Mf).call(this), u(this, ft, Mr).call(this, { forceInstant: !0 });
    });
  }
  disconnectedCallback() {
    this.removeEventListener("click", l(this, Ju)), this.removeEventListener("keydown", l(this, td)), l(this, Ur)?.disconnect(), g(this, Ur, null), l(this, Is)?.disconnect(), g(this, Is, null), l(this, er) && (cancelAnimationFrame(l(this, er)), g(this, er, 0)), g(this, Hr, !1), g(this, kn, !1);
  }
  get selectedSegment() {
    return l(this, tr);
  }
  set selectedSegment(t) {
    const i = this.querySelectorAll("fig-segment");
    for (const s of i) {
      const r = s === t, o = s.hasAttribute("selected");
      r && !o ? s.setAttribute("selected", "true") : !r && o && s.removeAttribute("selected");
    }
    g(this, tr, t instanceof HTMLElement && this.contains(t) ? t : null), u(this, ft, Ef).call(this), u(this, ft, Mr).call(this);
  }
  get value() {
    return this.getAttribute("value") || "";
  }
  set value(t) {
    if (t == null) {
      this.removeAttribute("value");
      return;
    }
    this.setAttribute("value", String(t));
  }
  handleClick(t) {
    if (this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false")
      return;
    const i = t.target.closest("fig-segment");
    !i || !this.contains(i) || u(this, ft, Lf).call(this, i);
  }
  attributeChangedCallback(t, i, s) {
    if (i !== s) {
      if (t === "disabled") {
        u(this, ft, Rf).call(this, s !== null && s !== "false"), u(this, ft, Mr).call(this, { forceInstant: !0 });
        return;
      }
      if (t === "value") {
        u(this, ft, If).call(this, { enforceFallback: !1 });
        return;
      }
      if (t === "animated") {
        u(this, ft, pb).call(this) || g(this, kn, !1), u(this, ft, Mr).call(this, { forceInstant: !0 });
        return;
      }
      t === "sizing" && u(this, ft, Mr).call(this, { forceInstant: !0 });
    }
  }
}
tr = new WeakMap(), Ju = new WeakMap(), td = new WeakMap(), Ur = new WeakMap(), Is = new WeakMap(), er = new WeakMap(), Hr = new WeakMap(), kn = new WeakMap(), ft = new WeakSet(), Qw = function(t) {
  this.dispatchEvent(
    new CustomEvent("input", {
      detail: t,
      bubbles: !0
    })
  ), this.dispatchEvent(
    new CustomEvent("change", {
      detail: t,
      bubbles: !0
    })
  );
}, db = function(t) {
  const i = t.getAttribute("value");
  if (i !== null) {
    const s = i.trim();
    if (s.length > 0)
      return s;
  }
  return t.textContent?.trim() || "";
}, fb = function() {
  const t = this.querySelectorAll("fig-segment");
  for (const i of t)
    if (i.hasAttribute("selected")) return i;
  return null;
}, Tw = function() {
  return Array.from(this.querySelectorAll("fig-segment")).filter(
    (t) => !t.hasAttribute("disabled") || t.getAttribute("disabled") === "false"
  );
}, Ef = function() {
  const t = Array.from(this.querySelectorAll("fig-segment")), i = t.find((s) => s.hasAttribute("selected"));
  t.forEach((s) => {
    const r = s.hasAttribute("disabled") && s.getAttribute("disabled") !== "false", o = s === i;
    s.setAttribute("aria-checked", o ? "true" : "false"), s.setAttribute("tabindex", !r && o ? "0" : "-1");
  });
}, Lf = function(t) {
  if (!t) return;
  const i = this.selectedSegment, s = this.value;
  this.selectedSegment = t;
  const r = u(this, ft, db).call(this, t);
  r ? this.setAttribute("value", r) : this.removeAttribute("value");
  const o = this.value;
  (i !== t || s !== o) && u(this, ft, Qw).call(this, o);
}, Ew = function(t) {
  if (this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false")
    return;
  const i = u(this, ft, Tw).call(this);
  if (!i.length) return;
  const s = i.findIndex(
    (a) => a.hasAttribute("selected")
  );
  let r = s >= 0 ? s : 0;
  switch (t.key) {
    case "ArrowLeft":
    case "ArrowUp":
      t.preventDefault(), r = r > 0 ? r - 1 : i.length - 1;
      break;
    case "ArrowRight":
    case "ArrowDown":
      t.preventDefault(), r = r < i.length - 1 ? r + 1 : 0;
      break;
    case "Home":
      t.preventDefault(), r = 0;
      break;
    case "End":
      t.preventDefault(), r = i.length - 1;
      break;
    case " ":
    case "Enter": {
      const a = t.target.closest("fig-segment");
      a && this.contains(a) && (t.preventDefault(), u(this, ft, Lf).call(this, a));
      return;
    }
    default:
      return;
  }
  const o = i[r];
  u(this, ft, Lf).call(this, o), o.focus(), requestAnimationFrame(() => {
    this.contains(o) && o.focus();
  });
}, Lw = function(t) {
  const i = String(t ?? "").trim();
  if (!i) return !1;
  const s = this.querySelectorAll("fig-segment");
  for (const r of s) {
    const o = u(this, ft, db).call(this, r);
    if (o && o === i)
      return this.selectedSegment = r, !0;
  }
  return !1;
}, pb = function() {
  const t = this.getAttribute("animated");
  return t === null ? !1 : t === "" ? !0 : t.trim().toLowerCase() === "true";
}, Mr = function({ forceInstant: t = !1 } = {}) {
  g(this, Hr, l(this, Hr) || t), !l(this, er) && g(this, er, requestAnimationFrame(() => {
    g(this, er, 0);
    const i = l(this, Hr);
    g(this, Hr, !1), u(this, ft, Mw).call(this, { forceInstant: i });
  }));
}, Mw = function({ forceInstant: t = !1 } = {}) {
  const i = this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false", s = u(this, ft, pb).call(this), r = l(this, tr) && this.contains(l(this, tr)) ? l(this, tr) : u(this, ft, fb).call(this);
  if (i || !s) {
    this.style.setProperty("--seg-indicator-opacity", "0"), this.style.setProperty("--seg-indicator-transition-duration", "0ms"), this.removeAttribute("data-indicator-ready"), (!s || i) && g(this, kn, !1);
    return;
  }
  if (!r) {
    if (l(this, kn)) return;
    this.style.setProperty("--seg-indicator-opacity", "0"), this.style.setProperty("--seg-indicator-transition-duration", "0ms"), this.removeAttribute("data-indicator-ready");
    return;
  }
  const o = this.getBoundingClientRect(), a = r.getBoundingClientRect();
  if (o.width <= 0 || a.width <= 0) {
    if (l(this, kn)) return;
    this.style.setProperty("--seg-indicator-opacity", "0"), this.style.setProperty("--seg-indicator-transition-duration", "0ms"), this.removeAttribute("data-indicator-ready");
    return;
  }
  const h = Math.max(0, a.left - o.left);
  this.style.setProperty("--seg-indicator-x", `${h}px`), this.style.setProperty("--seg-indicator-w", `${a.width}px`), this.style.setProperty("--seg-indicator-opacity", "1"), this.style.setProperty(
    "--seg-indicator-transition-duration",
    !l(this, kn) || t ? "0ms" : "150ms"
  ), this.setAttribute("data-indicator-ready", "true"), g(this, kn, !0);
}, Iw = function() {
  l(this, Is)?.disconnect(), g(this, Is, new ResizeObserver(() => {
    u(this, ft, Mr).call(this);
  })), u(this, ft, Mf).call(this);
}, Mf = function() {
  l(this, Is) && (l(this, Is).disconnect(), l(this, Is).observe(this), this.querySelectorAll("fig-segment").forEach((t) => {
    l(this, Is)?.observe(t);
  }));
}, If = function({ enforceFallback: t = !1 } = {}) {
  const i = this.querySelectorAll("fig-segment");
  if (i.length === 0) {
    g(this, tr, null), u(this, ft, Mr).call(this, { forceInstant: !0 });
    return;
  }
  const s = this.getAttribute("value"), r = s?.trim() ?? "";
  if (s !== null) {
    if (r !== s) {
      this.setAttribute("value", r);
      return;
    }
    if (r && u(this, ft, Lw).call(this, r))
      return;
  }
  const o = u(this, ft, fb).call(this);
  if (o) {
    this.selectedSegment = o;
    return;
  }
  t && (this.selectedSegment = i[0]);
}, Rw = function() {
  l(this, Ur)?.disconnect(), g(this, Ur, new MutationObserver((t) => {
    let i = !1;
    for (const s of t) {
      if (s.type === "childList") {
        i = !0;
        break;
      }
      if (s.type === "attributes" && s.target instanceof HTMLElement && s.target.tagName.toLowerCase() === "fig-segment" && (s.attributeName === "value" || s.attributeName === "selected")) {
        i = !0;
        break;
      }
      if (s.type === "characterData") {
        i = !0;
        break;
      }
    }
    i && (u(this, ft, Rf).call(this, this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false"), u(this, ft, Mf).call(this), u(this, ft, If).call(this, { enforceFallback: !0 }), u(this, ft, Ef).call(this));
  })), l(this, Ur).observe(this, {
    childList: !0,
    subtree: !0,
    characterData: !0,
    attributes: !0,
    attributeFilter: ["value", "selected"]
  });
}, Rf = function(t) {
  this.setAttribute("aria-disabled", t ? "true" : "false"), this.querySelectorAll("fig-segment").forEach((i) => {
    t ? (i.setAttribute("disabled", ""), i.setAttribute("aria-disabled", "true")) : (i.removeAttribute("disabled"), i.removeAttribute("aria-disabled"));
  }), u(this, ft, Ef).call(this);
};
customElements.define("fig-segmented-control", H2);
var ir, vh, Kr, li, Ei, ls, Pt, Mc, Dw, Zw, gb, Df, Zf, mb, bb, Xf, Ob, Xw, vb, Ic;
class K2 extends HTMLElement {
  constructor() {
    super(...arguments);
    O(this, Pt);
    O(this, ir, "segments");
    // "segments" | "dropdown"
    O(this, vh, 0);
    O(this, Kr, null);
    O(this, li, []);
    O(this, Ei, null);
    O(this, ls, !1);
  }
  static get observedAttributes() {
    return ["options", "value", "disabled", "full", "sizing"];
  }
  connectedCallback() {
    if (u(this, Pt, gb).call(this), u(this, Pt, Dw).call(this)) {
      u(this, Pt, Zw).call(this), u(this, Pt, Ob).call(this), tn(this, () => tn(this, () => u(this, Pt, Ic).call(this)));
      return;
    }
    u(this, Pt, Df).call(this), u(this, Pt, Ob).call(this), tn(this, () => tn(this, () => u(this, Pt, Ic).call(this)));
  }
  disconnectedCallback() {
    l(this, Kr)?.disconnect(), g(this, Kr, null);
  }
  get value() {
    return this.getAttribute("value") || "";
  }
  set value(t) {
    t == null ? this.removeAttribute("value") : this.setAttribute("value", String(t));
  }
  get options() {
    return l(this, li).slice();
  }
  set options(t) {
    if (Array.isArray(t)) {
      const s = t.some((r) => String(r).includes(",")) ? JSON.stringify(t) : t.join(",");
      this.setAttribute("options", s);
    } else
      this.setAttribute("options", String(t || ""));
  }
  attributeChangedCallback(t, i, s) {
    if (i !== s) {
      if (t === "options") {
        u(this, Pt, gb).call(this), u(this, Pt, mb).call(this);
        return;
      }
      if (t === "value") {
        u(this, Pt, bb).call(this);
        return;
      }
      if (t === "disabled") {
        u(this, Pt, Xf).call(this, "disabled");
        return;
      }
      if (t === "full") {
        u(this, Pt, Xf).call(this, "full");
        return;
      }
      t === "sizing" && (u(this, Pt, Xf).call(this, "sizing"), u(this, Pt, mb).call(this));
    }
  }
}
ir = new WeakMap(), vh = new WeakMap(), Kr = new WeakMap(), li = new WeakMap(), Ei = new WeakMap(), ls = new WeakMap(), Pt = new WeakSet(), Mc = function(t) {
  const i = t?.detail;
  if (typeof i == "string") return i;
  const s = t?.currentTarget?.value ?? t?.target?.value ?? this.getAttribute("value");
  return s == null ? null : String(s);
}, Dw = function() {
  if (l(this, li).length === 0) return !1;
  const t = this.querySelector(":scope > fig-segmented-control");
  if (t) {
    const s = t.querySelectorAll("fig-segment");
    return s.length !== l(this, li).length ? !1 : Array.from(s).every(
      (r, o) => r.getAttribute("value") === l(this, li)[o]
    );
  }
  const i = this.querySelector(":scope > fig-dropdown");
  if (i) {
    const s = i.querySelectorAll("option");
    return s.length === l(this, li).length && Array.from(s).every(
      (r, o) => r.textContent?.trim() === l(this, li)[o]
    );
  }
  return !1;
}, Zw = function() {
  const t = this.querySelector(":scope > fig-segmented-control");
  t ? (g(this, Ei, t), g(this, ir, "segments")) : (g(this, Ei, this.querySelector(":scope > fig-dropdown")), g(this, ir, "dropdown")), u(this, Pt, bb).call(this);
}, gb = function() {
  const t = this.getAttribute("options") || "";
  if (t.startsWith("["))
    try {
      g(this, li, JSON.parse(t));
      return;
    } catch {
    }
  const i = t.includes(`
`) ? `
` : ",";
  g(this, li, t.split(i).map((s) => s.trim()).filter(Boolean));
}, Df = function() {
  if (this.innerHTML = "", l(this, li).length === 0) return;
  const t = document.createElement("fig-segmented-control");
  t.setAttribute("sizing", this.getAttribute("sizing") || "equal"), this.hasAttribute("disabled") && t.setAttribute("disabled", ""), this.hasAttribute("full") && t.setAttribute("full", "");
  const i = this.getAttribute("value");
  for (const s of l(this, li)) {
    const r = document.createElement("fig-segment");
    r.setAttribute("value", s), r.textContent = s, i === s && r.setAttribute("selected", "true"), t.appendChild(r);
  }
  i && t.setAttribute("value", i), t.addEventListener("input", (s) => {
    if (s.stopPropagation(), l(this, ls)) return;
    const r = u(this, Pt, Mc).call(this, s);
    r !== null && (g(this, ls, !0), this.setAttribute("value", r), g(this, ls, !1), this.dispatchEvent(
      new CustomEvent("input", {
        detail: r,
        bubbles: !0,
        composed: !0
      })
    ));
  }), t.addEventListener("change", (s) => {
    if (s.stopPropagation(), l(this, ls)) return;
    const r = u(this, Pt, Mc).call(this, s);
    r !== null && this.dispatchEvent(
      new CustomEvent("change", {
        detail: r,
        bubbles: !0,
        composed: !0
      })
    );
  }), this.appendChild(t), g(this, Ei, t), g(this, ir, "segments");
}, Zf = function() {
  if (this.innerHTML = "", l(this, li).length === 0) return;
  const t = document.createElement("fig-dropdown");
  this.hasAttribute("disabled") && t.setAttribute("disabled", "");
  const i = this.getAttribute("value");
  for (const s of l(this, li)) {
    const r = document.createElement("option");
    r.value = s, r.textContent = s, i === s && (r.selected = !0), t.appendChild(r);
  }
  i && t.setAttribute("value", i), t.addEventListener("input", (s) => {
    if (s.stopPropagation(), l(this, ls)) return;
    const r = u(this, Pt, Mc).call(this, s);
    r && (g(this, ls, !0), this.setAttribute("value", r), g(this, ls, !1), this.dispatchEvent(
      new CustomEvent("input", {
        detail: r,
        bubbles: !0,
        composed: !0
      })
    ));
  }), t.addEventListener("change", (s) => {
    if (s.stopPropagation(), l(this, ls)) return;
    const r = u(this, Pt, Mc).call(this, s);
    r && this.dispatchEvent(
      new CustomEvent("change", {
        detail: r,
        bubbles: !0,
        composed: !0
      })
    );
  }), this.appendChild(t), g(this, Ei, t), g(this, ir, "dropdown");
}, mb = function() {
  l(this, ir) === "segments" ? (u(this, Pt, Df).call(this), requestAnimationFrame(() => {
    requestAnimationFrame(() => u(this, Pt, Ic).call(this));
  })) : u(this, Pt, Zf).call(this);
}, bb = function() {
  if (!l(this, Ei) || l(this, ls)) return;
  const t = this.getAttribute("value") || "";
  l(this, Ei).value = t;
}, Xf = function(t) {
  l(this, Ei) && (this.hasAttribute(t) ? l(this, Ei).setAttribute(t, this.getAttribute(t) || "") : l(this, Ei).removeAttribute(t));
}, Ob = function() {
  l(this, Kr)?.disconnect(), g(this, Kr, new ResizeObserver(() => {
    u(this, Pt, Ic).call(this);
  })), l(this, Kr).observe(this);
}, Xw = function(t) {
  const i = document.createRange();
  i.selectNodeContents(t);
  const s = i.getBoundingClientRect().width, o = t.getBoundingClientRect().width, a = getComputedStyle(t), h = parseFloat(a.paddingLeft) || 0, c = parseFloat(a.paddingRight) || 0, d = o - h - c;
  return s > d + 0.5;
}, vb = function() {
  const t = this.querySelectorAll("fig-segment");
  for (const i of t)
    if (u(this, Pt, Xw).call(this, i)) return !0;
  return !1;
}, Ic = function() {
  if (!(l(this, li).length <= 1))
    if (l(this, ir) === "segments") {
      const t = l(this, Ei);
      (t && t.scrollWidth > t.clientWidth + 1 || u(this, Pt, vb).call(this)) && (g(this, vh, this.clientWidth), u(this, Pt, Zf).call(this));
    } else
      l(this, vh) > 0 && this.clientWidth >= l(this, vh) && (u(this, Pt, Df).call(this), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const t = l(this, Ei);
          (t && t.scrollWidth > t.clientWidth + 1 || u(this, Pt, vb).call(this)) && u(this, Pt, Zf).call(this);
        });
      }));
};
customElements.define("fig-options", K2);
var xl, vi, yh, xh, Ig, Rg, wl, Sl, kl, Al, $l, Cl, Pl, ed, id, sd, B, yb, zw, _w, xb, zf, Fw, _f, Fo, Rc, Dc, wb, Ir, Ff, fn, Sb, kb, qw, Nw, Bw, jw;
class J2 extends HTMLElement {
  constructor() {
    super();
    O(this, B);
    O(this, xl, !1);
    O(this, vi, !1);
    O(this, yh, !1);
    O(this, xh, "");
    O(this, Ig, [
      "aria-label",
      "aria-labelledby",
      "aria-describedby",
      "aria-invalid",
      "aria-required",
      "aria-valuetext"
    ]);
    // Private fields declarations
    O(this, Rg, {
      range: { min: 0, max: 100, step: 1 },
      hue: { min: 0, max: 255, step: 1 },
      delta: { min: -100, max: 100, step: 1 },
      stepper: { min: 0, max: 100, step: 25 },
      opacity: { min: 0, max: 100, step: 0.1, color: "#FF0000" }
    });
    O(this, wl);
    O(this, Sl);
    O(this, kl);
    O(this, Al);
    O(this, $l);
    O(this, Cl);
    O(this, Pl);
    O(this, ed, null);
    O(this, id, null);
    O(this, sd, null);
    this.initialInnerHTML = this.innerHTML, g(this, wl, (t) => {
      t.stopPropagation(), u(this, B, qw).call(this);
    }), g(this, Sl, (t) => {
      t.stopPropagation(), u(this, B, Nw).call(this);
    }), g(this, $l, (t) => {
      u(this, B, Bw).call(this, t);
    }), g(this, kl, (t) => {
      t.stopPropagation(), u(this, B, Fw).call(this);
    }), g(this, Al, (t) => {
      t.stopPropagation(), u(this, B, jw).call(this);
    }), g(this, Cl, () => {
      g(this, xl, !0);
    }), g(this, Pl, () => {
      g(this, xl, !1);
    });
  }
  connectedCallback() {
    if (u(this, B, zw).call(this)) {
      u(this, B, _w).call(this), u(this, B, xb).call(this), u(this, B, fn).call(this);
      return;
    }
    u(this, B, zf).call(this);
  }
  get value() {
    if (l(this, xh) !== "") return l(this, xh);
    const t = this.getAttribute("value");
    return t !== null ? String(u(this, B, Ir).call(this, t)) : "";
  }
  set value(t) {
    const i = t == null ? "" : String(t), r = this.min !== void 0 || this.max !== void 0 ? String(u(this, B, Ir).call(this, i)) : i;
    g(this, xh, r), this.getAttribute("value") !== r && (g(this, yh, !0), this.setAttribute("value", r), g(this, yh, !1)), this.input && this.input.value !== r && (this.input.value = r, this.input.setAttribute("aria-valuenow", r)), this.figInputNumber && this.figInputNumber.setAttribute(
      "value",
      l(this, vi) ? "" : r
    ), this.input && u(this, B, Ff).call(this);
  }
  disconnectedCallback() {
    this.input && (this.input.removeEventListener("input", l(this, wl)), this.input.removeEventListener("change", l(this, Sl)), this.input.removeEventListener("keydown", l(this, $l)), this.input.removeEventListener("pointerdown", l(this, Cl)), this.input.removeEventListener("pointerup", l(this, Pl))), this.figInputNumber && (this.figInputNumber.removeEventListener(
      "input",
      l(this, kl)
    ), this.figInputNumber.removeEventListener(
      "change",
      l(this, Al)
    ));
  }
  static get observedAttributes() {
    return [
      "value",
      "step",
      "min",
      "max",
      "type",
      "variant",
      "disabled",
      "color",
      "units",
      "transform",
      "text",
      "placeholder",
      "default",
      "precision",
      "aria-label",
      "aria-labelledby",
      "aria-describedby",
      "aria-invalid",
      "aria-required",
      "aria-valuetext"
    ];
  }
  focus() {
    if (this.text && this.figInputNumber) {
      this.figInputNumber.focus();
      return;
    }
    this.input.focus();
  }
  attributeChangedCallback(t, i, s) {
    if (!(t === "value" && l(this, yh)) && this.input)
      switch (t) {
        case "color":
          this.color = s, this.style.setProperty("--color", this.color);
          break;
        case "disabled":
          this.disabled = this.input.disabled = s !== null && s !== "false", this.figInputNumber && (this.figInputNumber.disabled = this.disabled, this.figInputNumber.setAttribute("disabled", this.disabled));
          break;
        case "value":
          if (l(this, xl)) break;
          g(this, vi, s === null || typeof s == "string" && s.trim() === ""), this.value = u(this, B, Ir).call(this, s), this.input.value = String(this.value), u(this, B, fn).call(this), this.figInputNumber && this.figInputNumber.setAttribute(
            "value",
            l(this, vi) ? "" : this.value
          );
          break;
        case "transform":
          this.transform = Number(s) || 1, this.figInputNumber && this.figInputNumber.setAttribute("transform", this.transform);
          break;
        case "precision":
          this.precision = s !== null ? Number(s) : null, this.figInputNumber && (this.precision !== null ? this.figInputNumber.setAttribute("precision", this.precision) : this.figInputNumber.removeAttribute("precision"));
          break;
        case "placeholder":
          this.placeholder = s !== null ? s : "##", this.figInputNumber && this.figInputNumber.setAttribute("placeholder", this.placeholder);
          break;
        case "default":
          this.default = s !== null ? s : this.type === "delta" ? 0 : this.min, u(this, B, Ff).call(this);
          break;
        case "min":
        case "max":
        case "step":
        case "type":
        case "variant":
        case "units":
          this[t] = s, u(this, B, zf).call(this);
          break;
        case "text":
          this.text = s !== "false", u(this, B, zf).call(this);
          break;
        case "aria-label":
        case "aria-labelledby":
        case "aria-describedby":
        case "aria-invalid":
        case "aria-required":
        case "aria-valuetext":
          u(this, B, Sb).call(this);
          break;
        default:
          this[t] = this.input[t] = s, u(this, B, fn).call(this);
          break;
      }
  }
}
xl = new WeakMap(), vi = new WeakMap(), yh = new WeakMap(), xh = new WeakMap(), Ig = new WeakMap(), Rg = new WeakMap(), wl = new WeakMap(), Sl = new WeakMap(), kl = new WeakMap(), Al = new WeakMap(), $l = new WeakMap(), Cl = new WeakMap(), Pl = new WeakMap(), ed = new WeakMap(), id = new WeakMap(), sd = new WeakMap(), B = new WeakSet(), yb = function() {
  const t = this.getAttribute("value");
  this.type = this.getAttribute("type") || "range", this.variant = this.getAttribute("variant") || "default", this.text = this.getAttribute("text") !== "false", this.units = this.getAttribute("units") || "", this.transform = Number(this.getAttribute("transform") || 1), this.disabled = !!this.getAttribute("disabled"), this.precision = this.hasAttribute("precision") ? Number(this.getAttribute("precision")) : null, this.placeholder = this.getAttribute("placeholder") !== null ? this.getAttribute("placeholder") : "##";
  const i = l(this, Rg)[this.type];
  this.min = Number(this.getAttribute("min") || i.min), this.max = Number(this.getAttribute("max") || i.max), this.step = Number(this.getAttribute("step") || i.step), this.color = this.getAttribute("color") || i?.color, this.default = this.hasAttribute("default") ? this.getAttribute("default") : this.type === "delta" ? 0 : this.min, g(this, vi, this.type !== "range" && (t === null || typeof t == "string" && t.trim() === "")), this.value = u(this, B, Ir).call(this, t);
}, zw = function() {
  return this.querySelector("[type=range]") ? this.getAttribute("text") !== "false" === !!this.querySelector("fig-input-number") : !1;
}, _w = function() {
  u(this, B, yb).call(this), this.color ? this.style.setProperty("--color", this.color) : this.style.removeProperty("--color"), this.input = this.querySelector("[type=range]"), this.inputContainer = this.querySelector(".fig-slider-input-container"), this.input.className = this.type, this.input.min = String(this.min), this.input.max = String(this.max), this.input.step = String(this.step), this.input.value = String(this.value), this.input.disabled = this.disabled, this.text ? this.input.setAttribute("tabindex", "-1") : this.input.removeAttribute("tabindex"), this.input.setAttribute("aria-valuemin", String(this.min)), this.input.setAttribute("aria-valuemax", String(this.max)), this.input.setAttribute("aria-valuenow", String(this.value)), this.figInputNumber = this.querySelector("fig-input-number"), this.figInputNumber && (this.figInputNumber.setAttribute("placeholder", this.placeholder), this.figInputNumber.setAttribute("min", String(this.min)), this.figInputNumber.setAttribute("max", String(this.max)), this.figInputNumber.setAttribute("transform", String(this.transform)), this.figInputNumber.setAttribute("step", String(this.step)), this.figInputNumber.setAttribute(
    "value",
    l(this, vi) ? "" : String(this.value)
  ), this.units ? this.figInputNumber.setAttribute("units", this.units) : this.figInputNumber.removeAttribute("units"), this.precision !== null ? this.figInputNumber.setAttribute("precision", String(this.precision)) : this.figInputNumber.removeAttribute("precision"), this.figInputNumber.disabled = this.disabled, this.figInputNumber.toggleAttribute("disabled", this.disabled));
}, xb = function() {
  u(this, B, Sb).call(this), this.input.removeEventListener("input", l(this, wl)), this.input.addEventListener("input", l(this, wl)), this.input.removeEventListener("change", l(this, Sl)), this.input.addEventListener("change", l(this, Sl)), this.input.removeEventListener("keydown", l(this, $l)), this.input.addEventListener("keydown", l(this, $l)), this.input.removeEventListener("pointerdown", l(this, Cl)), this.input.addEventListener("pointerdown", l(this, Cl)), this.input.removeEventListener("pointerup", l(this, Pl)), this.input.addEventListener("pointerup", l(this, Pl)), this.default && this.style.setProperty(
    "--default",
    u(this, B, _f).call(this, this.default)
  ), this.figInputNumber && (u(this, B, kb).call(this), this.figInputNumber.removeEventListener(
    "input",
    l(this, kl)
  ), this.figInputNumber.addEventListener(
    "input",
    l(this, kl)
  ), this.figInputNumber.removeEventListener(
    "change",
    l(this, Al)
  ), this.figInputNumber.addEventListener(
    "change",
    l(this, Al)
  ));
}, zf = function() {
  u(this, B, yb).call(this), this.color && this.style.setProperty("--color", this.color);
  let t = "", i = `<div class="fig-slider-input-container" role="group">
                <input 
                    type="range"
                    ${this.text ? 'tabindex="-1"' : ""}
                    ${this.disabled ? "disabled" : ""}
                    min="${this.min}"
                    max="${this.max}"
                    step="${this.step}"
                    class="${this.type}"
                    value="${this.value}"
                    aria-valuemin="${this.min}"
                    aria-valuemax="${this.max}"
                    aria-valuenow="${this.value}">
                ${this.initialInnerHTML}
            </div>`;
  if (this.text ? t = `${i}
                    <fig-input-number
                        placeholder="${this.placeholder}"
                        min="${this.min}"
                        max="${this.max}"
                        transform="${this.transform}"
                        step="${this.step}"
                        value="${l(this, vi) ? "" : this.value}"
                        ${this.units ? `units="${this.units}"` : ""}
                        ${this.precision !== null ? `precision="${this.precision}"` : ""}>
                    </fig-input-number>` : t = i, this.innerHTML = t, this.input = this.querySelector("[type=range]"), this.inputContainer = this.querySelector(".fig-slider-input-container"), this.figInputNumber = this.querySelector("fig-input-number"), u(this, B, xb).call(this), this.datalist = this.querySelector("datalist"), this.datalist)
    this.inputContainer.append(this.datalist), this.datalist.setAttribute(
      "id",
      this.datalist.getAttribute("id") || Ss()
    ), this.input.setAttribute("list", this.datalist.getAttribute("id"));
  else if (this.type === "stepper") {
    this.datalist = document.createElement("datalist"), this.datalist.setAttribute("id", Ss());
    let s = (this.max - this.min) / this.step + 1;
    for (let r = 0; r < s; r++) {
      let o = document.createElement("option");
      o.setAttribute("value", this.min + r * this.step), this.datalist.append(o);
    }
    this.inputContainer.append(this.datalist), this.input.setAttribute("list", this.datalist.getAttribute("id"));
  } else if (this.type === "delta") {
    this.datalist = document.createElement("datalist"), this.datalist.setAttribute("id", Ss());
    let s = document.createElement("option");
    s.setAttribute("value", this.default), this.datalist.append(s), this.inputContainer.append(this.datalist), this.input.setAttribute("list", this.datalist.getAttribute("id"));
  }
  if (this.datalist) {
    let s = this.datalist.querySelector(
      `option[value='${this.default}']`
    );
    s && s.setAttribute("default", "true");
  }
  u(this, B, fn).call(this);
}, Fw = function() {
  if (this.figInputNumber) {
    const t = this.figInputNumber.value;
    g(this, vi, t == null || typeof t == "string" && t.trim() === "");
    const i = u(this, B, Ir).call(this, t);
    this.value = i, this.input.value = String(i), u(this, B, fn).call(this), this.dispatchEvent(
      new CustomEvent("input", { detail: this.value, bubbles: !0 })
    );
  }
}, _f = function(t) {
  const { min: i, max: s } = u(this, B, Rc).call(this), r = s - i;
  return r === 0 ? 0 : (Number(t) - i) / r;
}, Fo = function(t) {
  if (t == null || typeof t == "string" && t.trim() === "") return null;
  const i = Number(t);
  return Number.isFinite(i) ? i : null;
}, Rc = function() {
  let t = u(this, B, Fo).call(this, this.min), i = u(this, B, Fo).call(this, this.max);
  return t === null && (t = 0), i === null && (i = t), t > i && ([t, i] = [i, t]), { min: t, max: i };
}, Dc = function(t) {
  const { min: i, max: s } = u(this, B, Rc).call(this);
  return Math.min(s, Math.max(i, t));
}, wb = function() {
  if (this.type === "delta") {
    const i = u(this, B, Fo).call(this, this.default);
    return i !== null ? u(this, B, Dc).call(this, i) : u(this, B, Dc).call(this, 0);
  }
  if (this.type === "range") {
    const { min: i, max: s } = u(this, B, Rc).call(this);
    return u(this, B, Dc).call(this, i + (s - i) / 2);
  }
  const { min: t } = u(this, B, Rc).call(this);
  return t;
}, Ir = function(t) {
  const i = u(this, B, Fo).call(this, t);
  return i === null ? u(this, B, wb).call(this) : u(this, B, Dc).call(this, i);
}, Ff = function() {
  const t = u(this, B, _f).call(this, this.value), i = u(this, B, _f).call(this, this.default), s = t === i ? 1 : 0;
  l(this, ed) !== t && (this.style.setProperty("--slider-complete", t), g(this, ed, t)), l(this, id) !== i && (this.style.setProperty("--default", i), g(this, id, i)), l(this, sd) !== s && (this.style.setProperty("--unchanged", s), g(this, sd, s));
}, fn = function() {
  let t = this.input.value;
  this.value = t, u(this, B, Ff).call(this), this.input.setAttribute("aria-valuenow", t), this.figInputNumber && this.figInputNumber.setAttribute(
    "value",
    l(this, vi) ? "" : t
  );
}, Sb = function() {
  if (this.input) {
    if (this.text) {
      this.input.setAttribute("aria-hidden", "true"), ["aria-label", "aria-labelledby", "aria-describedby", "aria-valuetext"].forEach(
        (t) => this.input.removeAttribute(t)
      ), u(this, B, kb).call(this);
      return;
    }
    this.input.removeAttribute("aria-hidden"), l(this, Ig).forEach((t) => {
      const i = this.getAttribute(t);
      i === null ? this.input.removeAttribute(t) : this.input.setAttribute(t, i);
    });
  }
}, kb = function() {
  this.figInputNumber && ["aria-label", "aria-labelledby", "aria-describedby", "aria-invalid", "aria-required"].forEach(
    (t) => {
      const i = this.getAttribute(t);
      i === null ? this.figInputNumber.removeAttribute(t) : this.figInputNumber.setAttribute(t, i);
    }
  );
}, qw = function() {
  g(this, vi, !1), u(this, B, fn).call(this), this.dispatchEvent(
    new CustomEvent("input", { detail: this.value, bubbles: !0 })
  );
}, Nw = function() {
  g(this, xl, !1), g(this, vi, !1), u(this, B, fn).call(this), this.dispatchEvent(
    new CustomEvent("change", { detail: this.value, bubbles: !0 })
  );
}, Bw = function(t) {
  if (this.disabled || !t.shiftKey || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(t.key))
    return;
  t.preventDefault(), g(this, vi, !1);
  const i = t.key === "ArrowRight" || t.key === "ArrowUp" ? 1 : -1, s = u(this, B, Fo).call(this, this.input.value) ?? u(this, B, wb).call(this), r = u(this, B, Fo).call(this, this.step) ?? 1, o = u(this, B, Ir).call(this, s + r * 10 * i);
  this.value = o, this.input.value = String(o), u(this, B, fn).call(this), this.dispatchEvent(
    new CustomEvent("input", { detail: this.value, bubbles: !0 })
  ), this.dispatchEvent(
    new CustomEvent("change", { detail: this.value, bubbles: !0 })
  );
}, jw = function() {
  if (this.figInputNumber) {
    const t = this.figInputNumber.value;
    g(this, vi, t == null || typeof t == "string" && t.trim() === "");
    const i = u(this, B, Ir).call(this, t);
    this.value = i, this.input.value = String(i), u(this, B, fn).call(this), this.dispatchEvent(
      new CustomEvent("change", { detail: this.value, bubbles: !0 })
    );
  }
};
customElements.define("fig-slider", J2);
var wh, sr, Ql, Tl, El, Sh, Jr, to, nd, Ll, eo, nr, Dg, H, Ab, Vw, Yw, Ww, Gw, qf, Nf, Bf, Rr, jf, Vf, Gn, Uw, Hw, Kw, Yf, Wf, Zc;
class tQ extends HTMLElement {
  constructor() {
    super();
    O(this, H);
    O(this, wh, !1);
    O(this, sr, !1);
    O(this, Ql);
    O(this, Tl);
    O(this, El);
    O(this, Sh);
    O(this, Jr);
    O(this, to);
    O(this, nd);
    O(this, Ll);
    O(this, eo, null);
    O(this, nr, 0);
    O(this, Dg, [
      "aria-label",
      "aria-labelledby",
      "aria-describedby",
      "aria-invalid",
      "aria-required"
    ]);
    g(this, Ql, u(this, H, Hw).bind(this)), g(this, Tl, u(this, H, Yf).bind(this)), g(this, El, u(this, H, Yf).bind(this)), g(this, Sh, u(this, H, Kw).bind(this)), g(this, Jr, (t) => {
      t.stopPropagation(), u(this, H, Uw).call(this, t);
    }), g(this, to, () => {
      u(this, H, Rr).call(this);
    }), g(this, nd, this.focus.bind(this)), g(this, Ll, u(this, H, Vw).bind(this));
  }
  connectedCallback() {
    this.multiline = this.hasAttribute("multiline") || !1, this.value = this.getAttribute("value") || "", this.type = this.getAttribute("type") || "text", this.placeholder = this.getAttribute("placeholder") || "", this.name = this.getAttribute("name") || null, this.readonly = this.hasAttribute("readonly") && this.getAttribute("readonly") !== "false", this.type === "number" && (this.getAttribute("step") && (this.step = Number(this.getAttribute("step"))), this.getAttribute("min") && (this.min = Number(this.getAttribute("min"))), this.getAttribute("max") && (this.max = Number(this.getAttribute("max"))), this.transform = Number(this.getAttribute("transform") || 1), this.getAttribute("value") && (this.value = Number(this.value))), this.input = u(this, H, Ab).call(this), this.input.readOnly = this.readonly, u(this, H, qf).call(this), u(this, H, Nf).call(this), u(this, H, Bf).call(this), u(this, H, Rr).call(this), u(this, H, jf).call(this), tg(this), u(this, H, Yw).call(this), this.type === "number" && (this.getAttribute("min") && this.input.setAttribute("min", u(this, H, Gn).call(this, this.min)), this.getAttribute("max") && this.input.setAttribute("max", u(this, H, Gn).call(this, this.max)), this.getAttribute("step") && this.input.setAttribute("step", u(this, H, Gn).call(this, this.step)), this.addEventListener("pointerdown", l(this, Sh))), this.removeEventListener("click", l(this, Ll)), this.addEventListener("click", l(this, Ll)), this.input.removeEventListener("change", l(this, Jr)), this.input.addEventListener("change", l(this, Jr)), this.input.removeEventListener("input", l(this, to)), this.input.addEventListener("input", l(this, to));
  }
  disconnectedCallback() {
    this.input && (this.input.removeEventListener("change", l(this, Jr)), this.input.removeEventListener("input", l(this, to))), this.removeEventListener("click", l(this, Ll)), this.removeEventListener("pointerdown", l(this, Sh)), window.removeEventListener("pointermove", l(this, Ql)), window.removeEventListener("pointerup", l(this, Tl)), window.removeEventListener("blur", l(this, El)), l(this, eo)?.disconnect(), g(this, eo, null), l(this, nr) && (cancelAnimationFrame(l(this, nr)), g(this, nr, 0));
  }
  focus() {
    this.input.focus();
  }
  /*
    get value() {
      return this.value;
    }
  
    set value(val) {
      this.value = val;
      this.setAttribute("value", val);
    }*/
  static get observedAttributes() {
    return [
      "value",
      "placeholder",
      "label",
      "disabled",
      "readonly",
      "type",
      "step",
      "min",
      "max",
      "transform",
      "name",
      "aria-label",
      "aria-labelledby",
      "aria-describedby",
      "aria-invalid",
      "aria-required"
    ];
  }
  attributeChangedCallback(t, i, s) {
    if (this.input)
      switch (t) {
        case "disabled":
          this.disabled = this.input.disabled = s !== null && s !== "false";
          break;
        case "readonly":
          this.readonly = s !== null && s !== "false", this.input.readOnly = this.readonly;
          break;
        case "transform":
          this.type === "number" && (this.transform = Number(s) || 1, this.input.value = u(this, H, Gn).call(this, this.value));
          break;
        case "value":
          if (l(this, wh)) break;
          let r = s;
          this.type === "number" ? (r = u(this, H, Wf).call(this, r, !1), this.value = r, this.input.value = u(this, H, Gn).call(this, r)) : (this.value = r, this.input.value = r), u(this, H, Rr).call(this);
          break;
        case "min":
        case "max":
        case "step":
          this[t] = this.input[t] = Number(s), this.input && this.input.setAttribute(t, s);
          break;
        case "name":
          this[t] = this.input[t] = s, this.input.setAttribute("name", s);
          break;
        case "placeholder":
          this.placeholder = s ?? "", this.input.placeholder = this.placeholder;
          break;
        case "type":
          this.type = s || "text", this.input.type = this.type, u(this, H, Nf).call(this), u(this, H, Bf).call(this), u(this, H, Rr).call(this), u(this, H, jf).call(this);
          break;
        case "aria-label":
        case "aria-labelledby":
        case "aria-describedby":
        case "aria-invalid":
        case "aria-required":
          u(this, H, qf).call(this);
          break;
        default:
          this[t] = this.input[t] = s;
          break;
      }
  }
}
wh = new WeakMap(), sr = new WeakMap(), Ql = new WeakMap(), Tl = new WeakMap(), El = new WeakMap(), Sh = new WeakMap(), Jr = new WeakMap(), to = new WeakMap(), nd = new WeakMap(), Ll = new WeakMap(), eo = new WeakMap(), nr = new WeakMap(), Dg = new WeakMap(), H = new WeakSet(), Ab = function() {
  const t = this.multiline, i = this.querySelector("input,textarea");
  if (i) {
    if (t ? i.tagName === "TEXTAREA" : i.tagName === "INPUT") return i;
    i.remove();
  }
  let s;
  return t ? (s = document.createElement("textarea"), s.value = this.value) : (s = document.createElement("input"), s.type = this.type, s.value = this.type === "number" ? u(this, H, Gn).call(this, this.value) : this.value), s.setAttribute("data-generated", "input-control"), this.name && (s.name = this.name), s.placeholder = this.placeholder, this.insertBefore(s, this.querySelector('[slot="append"]')), s;
}, Vw = function(t) {
  const i = t.target?.closest?.("[slot]");
  !i || i.parentElement !== this || this.focus();
}, Yw = function() {
  l(this, eo)?.disconnect(), g(this, eo, new MutationObserver(() => u(this, H, Ww).call(this))), l(this, eo).observe(this, {
    childList: !0,
    characterData: !0,
    subtree: !0
  });
}, Ww = function() {
  l(this, nr) || g(this, nr, requestAnimationFrame(() => {
    g(this, nr, 0), this.isConnected && u(this, H, Gw).call(this);
  }));
}, Gw = function() {
  (!this.input || !this.contains(this.input)) && (this.input = u(this, H, Ab).call(this), this.input.readOnly = this.readonly, this.input.addEventListener("change", l(this, Jr)), this.input.addEventListener("input", l(this, to))), u(this, H, qf).call(this), u(this, H, Nf).call(this), u(this, H, Bf).call(this), u(this, H, Rr).call(this), u(this, H, jf).call(this), tg(this);
}, qf = function() {
  this.input && l(this, Dg).forEach((t) => {
    const i = this.getAttribute(t);
    i === null ? this.input.removeAttribute(t) : this.input.setAttribute(t, i);
  });
}, Nf = function() {
  const t = this.querySelector(
    '[slot="prepend"][data-generated="search-prefix"]'
  );
  if (this.type !== "search") {
    t?.remove();
    return;
  }
  if (this.querySelector('[slot="prepend"]:not([data-generated])')) {
    t?.remove();
    return;
  }
  if (t) {
    const r = t.querySelector("fig-icon");
    r && r.getAttribute("name") !== "search" && r.setAttribute("name", "search");
    return;
  }
  const s = nn("search");
  s.setAttribute("slot", "prepend"), s.setAttribute("data-generated", "search-prefix"), s.setAttribute("color", "var(--figma-color-icon)"), s.addEventListener("click", l(this, nd)), this.prepend(s);
}, Bf = function() {
  const t = this.querySelector(
    '[slot="append"][data-generated="search-clear"]'
  );
  if (this.type !== "search") {
    t?.remove();
    return;
  }
  if (this.querySelector('[slot="append"]:not([data-generated])')) {
    t?.remove();
    return;
  }
  if (t) {
    const h = t.querySelector("fig-icon");
    h && h.getAttribute("name") !== "close" && h.setAttribute("name", "close");
    return;
  }
  const s = document.createElement("span");
  s.setAttribute("slot", "append"), s.setAttribute("data-generated", "search-clear");
  const r = document.createElement("fig-tooltip");
  r.setAttribute("text", "Clear search");
  const o = document.createElement("fig-button");
  o.setAttribute("variant", "ghost"), o.setAttribute("icon", ""), o.setAttribute("aria-label", "Clear search");
  const a = nn("close", { size: "small" });
  a.setAttribute("color", "var(--figma-color-icon-secondary)"), o.append(a), r.append(o), s.append(r), this.append(s), o.addEventListener("click", (h) => {
    if (h.preventDefault(), h.stopPropagation(), !this.input || this.input.value === "") {
      this.focus();
      return;
    }
    this.value = "", this.input.value = "", this.dispatchEvent(new CustomEvent("input", { detail: "", bubbles: !0 })), this.dispatchEvent(new CustomEvent("change", { detail: "", bubbles: !0 })), u(this, H, Rr).call(this), this.focus();
  });
}, Rr = function() {
  if (this.type !== "search") {
    this.removeAttribute("data-search-has-value");
    return;
  }
  this.toggleAttribute("data-search-has-value", !!this.input?.value);
}, jf = function() {
  const t = this.querySelector(
    '[slot="append"][data-generated="password-toggle"]'
  );
  if (this.type !== "password") {
    t?.remove(), g(this, sr, !1);
    return;
  }
  if (this.querySelector('[slot="append"]:not([data-generated])')) {
    t?.remove();
    return;
  }
  if (t) {
    u(this, H, Vf).call(this, t);
    return;
  }
  const s = document.createElement("span");
  s.setAttribute("slot", "append"), s.setAttribute("data-generated", "password-toggle");
  const r = document.createElement("fig-tooltip"), o = document.createElement("fig-button");
  o.setAttribute("variant", "ghost"), o.setAttribute("icon", "");
  const a = nn("visible", { size: "small" });
  a.setAttribute("color", "var(--figma-color-icon-secondary)"), o.append(a), r.append(o), s.append(r), this.append(s), u(this, H, Vf).call(this, s), o.addEventListener("click", (h) => {
    h.preventDefault(), h.stopPropagation(), g(this, sr, !l(this, sr)), this.input && (this.input.type = l(this, sr) ? "text" : "password"), u(this, H, Vf).call(this, s), this.focus();
  });
}, Vf = function(t) {
  const i = t.querySelector("fig-tooltip"), s = t.querySelector("fig-button"), r = t.querySelector("fig-icon"), o = l(this, sr) ? "Hide password" : "Show password";
  i?.setAttribute("text", o), s?.setAttribute("aria-label", o), r?.setAttribute("name", l(this, sr) ? "visible" : "hidden");
}, Gn = function(t) {
  if (t === "") return "";
  let i = Number(t) * (this.transform || 1);
  return i = u(this, H, Zc).call(this, i), i;
}, Uw = function(t) {
  t.stopPropagation();
  let i = t.target.value, s = i;
  this.type === "number" && (i = i / (this.transform || 1), i = u(this, H, Wf).call(this, i, !1), s = i * (this.transform || 1)), this.value = i, this.input.value = s, u(this, H, Rr).call(this), this.dispatchEvent(
    new CustomEvent("input", { detail: this.value, bubbles: !0 })
  ), this.dispatchEvent(
    new CustomEvent("change", { detail: this.value, bubbles: !0 })
  );
}, Hw = function(t) {
  if (this.type !== "number") return;
  if (t.buttons === 0) {
    u(this, H, Yf).call(this);
    return;
  }
  let i = (this.step || 1) * t.movementX, s = Number(this.input.value);
  s = s / (this.transform || 1) + i, s = u(this, H, Wf).call(this, s, !1);
  let r = s * (this.transform || 1);
  s = u(this, H, Zc).call(this, s), r = u(this, H, Zc).call(this, r), this.value = s, this.input.value = r, this.dispatchEvent(
    new CustomEvent("input", { detail: this.value, bubbles: !0 })
  ), this.dispatchEvent(
    new CustomEvent("change", { detail: this.value, bubbles: !0 })
  );
}, Kw = function(t) {
  this.type === "number" && (t.altKey || t.target.closest("[slot]")) && (g(this, wh, !0), this.input.style.cursor = this.style.cursor = document.body.style.cursor = "ew-resize", this.style.userSelect = "none", window.addEventListener("pointermove", l(this, Ql)), window.addEventListener("pointerup", l(this, Tl)), window.addEventListener("blur", l(this, El)));
}, Yf = function(t) {
  this.type === "number" && (g(this, wh, !1), this.input.style.cursor = this.style.cursor = document.body.style.cursor = "", this.style.userSelect = "all", window.removeEventListener("pointermove", l(this, Ql)), window.removeEventListener("pointerup", l(this, Tl)), window.removeEventListener("blur", l(this, El)));
}, Wf = function(t, i = !0) {
  let s = t;
  return this.type === "number" && (s = Number(s), typeof this.min == "number" && (s = Math.max(
    i ? u(this, H, Gn).call(this, this.min) : this.min,
    s
  )), typeof this.max == "number" && (s = Math.min(
    i ? u(this, H, Gn).call(this, this.max) : this.max,
    s
  )), s = u(this, H, Zc).call(this, s)), s;
}, Zc = function(t, i = 2) {
  const s = Math.round(t * 100) / 100;
  return Number.isInteger(s) ? s : s.toFixed(i);
};
customElements.define("fig-input-text", tQ);
var Ml, Il, Rl, kh, io, so, no, ro, oo, Zg, Dl, as, Ah, $h, Zl, Ch, lo, Ne, ao, rr, Xg, rd, M, Cb, Jw, Gf, Uf, ji, tS, Pb, eS, iS, sS, nS, Hf, Ke, Dr, Qi, eQ, rS, oS, lS, aS, hS, cS, uS, Kf, qo, Jf;
const Ru = class Ru extends HTMLElement {
  constructor() {
    super();
    O(this, M);
    O(this, Ml);
    O(this, Il);
    O(this, Rl);
    O(this, kh);
    O(this, io);
    O(this, so);
    O(this, no);
    O(this, ro);
    O(this, oo);
    O(this, Zg);
    O(this, Dl);
    O(this, as);
    O(this, Ah);
    O(this, $h);
    O(this, Zl);
    O(this, Ch);
    O(this, lo, !1);
    O(this, Ne, null);
    O(this, ao, null);
    O(this, rr, 0);
    O(this, Xg, [
      "aria-label",
      "aria-labelledby",
      "aria-describedby",
      "aria-invalid",
      "aria-required"
    ]);
    g(this, Ml, u(this, M, cS).bind(this)), g(this, Il, u(this, M, Kf).bind(this)), g(this, Rl, u(this, M, Kf).bind(this)), g(this, kh, u(this, M, uS).bind(this)), g(this, io, (t) => {
      t.stopPropagation(), u(this, M, hS).call(this, t);
    }), g(this, so, (t) => {
      t.stopPropagation(), u(this, M, aS).call(this, t);
    }), g(this, no, (t) => {
      u(this, M, rS).call(this, t);
    }), g(this, ro, (t) => {
      u(this, M, oS).call(this, t);
    }), g(this, oo, (t) => {
      u(this, M, lS).call(this, t);
    }), g(this, Zg, this.focus.bind(this)), g(this, Dl, u(this, M, eS).bind(this));
  }
  connectedCallback() {
    const t = this.getAttribute("value");
    this.value = t !== null && t !== "" ? Number(t) : "", this.placeholder = this.getAttribute("placeholder") || "", this.name = this.getAttribute("name") || null, g(this, Ah, this.getAttribute("units") || "");
    const i = this.getAttribute("units-disallow");
    g(this, $h, u(this, M, Cb).call(this, i === null ? l(Ru, rd) : i)), u(this, M, Gf).call(this), g(this, Zl, this.getAttribute("unit-position") || "suffix"), g(this, Ch, this.hasAttribute("precision") ? Number(this.getAttribute("precision")) : 2), this.getAttribute("step") && (this.step = Number(this.getAttribute("step"))), this.getAttribute("min") && (this.min = Number(this.getAttribute("min"))), this.getAttribute("max") && (this.max = Number(this.getAttribute("max"))), this.transform = Number(this.getAttribute("transform") || 1);
    const s = this.hasAttribute("steppers") && this.getAttribute("steppers") !== "false";
    if (this.input = u(this, M, Pb).call(this), u(this, M, Hf).call(this), this.getAttribute("min") && (this.min = Number(this.getAttribute("min"))), this.getAttribute("max") && (this.max = Number(this.getAttribute("max"))), this.getAttribute("step") && (this.step = Number(this.getAttribute("step"))), u(this, M, Uf).call(this, s), this.hasAttribute("disabled")) {
      const r = this.getAttribute("disabled");
      this.disabled = this.input.disabled = r !== "false";
    }
    u(this, M, ji).call(this), u(this, M, Ke).call(this), tg(this), this.addEventListener("pointerdown", l(this, kh)), this.removeEventListener("click", l(this, Dl)), this.addEventListener("click", l(this, Dl)), u(this, M, iS).call(this), this.input.removeEventListener("change", l(this, io)), this.input.addEventListener("change", l(this, io)), this.input.removeEventListener("input", l(this, so)), this.input.addEventListener("input", l(this, so)), this.input.removeEventListener("focus", l(this, no)), this.input.addEventListener("focus", l(this, no)), this.input.removeEventListener("blur", l(this, ro)), this.input.addEventListener("blur", l(this, ro)), this.input.removeEventListener("keydown", l(this, oo)), this.input.addEventListener("keydown", l(this, oo));
  }
  disconnectedCallback() {
    this.input && (this.input.removeEventListener("change", l(this, io)), this.input.removeEventListener("input", l(this, so)), this.input.removeEventListener("focus", l(this, no)), this.input.removeEventListener("blur", l(this, ro)), this.input.removeEventListener("keydown", l(this, oo))), this.removeEventListener("click", l(this, Dl)), this.removeEventListener("pointerdown", l(this, kh)), window.removeEventListener("pointermove", l(this, Ml)), window.removeEventListener("pointerup", l(this, Il)), window.removeEventListener("blur", l(this, Rl)), l(this, ao)?.disconnect(), g(this, ao, null), l(this, rr) && (cancelAnimationFrame(l(this, rr)), g(this, rr, 0));
  }
  focus() {
    this.input.focus();
  }
  static get observedAttributes() {
    return [
      "value",
      "placeholder",
      "disabled",
      "step",
      "min",
      "max",
      "transform",
      "name",
      "units",
      "units-disallow",
      "unit-position",
      "steppers",
      "precision",
      "aria-label",
      "aria-labelledby",
      "aria-describedby",
      "aria-invalid",
      "aria-required"
    ];
  }
  attributeChangedCallback(t, i, s) {
    if (this.input)
      switch (t) {
        case "disabled":
          this.disabled = this.input.disabled = s !== null && s !== "false", u(this, M, ji).call(this);
          break;
        case "units":
          g(this, Ah, s || ""), u(this, M, Gf).call(this), this.input.value = u(this, M, Qi).call(this, this.value), u(this, M, Ke).call(this);
          break;
        case "units-disallow":
          g(this, $h, u(this, M, Cb).call(this, s === null ? l(Ru, rd) : s)), u(this, M, Gf).call(this), this.input.value = u(this, M, Qi).call(this, this.value), u(this, M, Ke).call(this);
          break;
        case "unit-position":
          g(this, Zl, s || "suffix"), this.input.value = u(this, M, Qi).call(this, this.value), u(this, M, Ke).call(this);
          break;
        case "transform":
          this.transform = Number(s) || 1, this.input.value = u(this, M, Qi).call(this, this.value), u(this, M, Ke).call(this);
          break;
        case "value":
          if (l(this, lo)) break;
          let r = s !== null && s !== "" ? Number(s) : "";
          r !== "" && (r = u(this, M, qo).call(this, r, !1)), this.value = r, this.input.value = u(this, M, Qi).call(this, this.value), u(this, M, ji).call(this), u(this, M, Ke).call(this);
          break;
        case "min":
        case "max":
        case "step":
          if (s === null || s === "") {
            this[t] = void 0, u(this, M, ji).call(this), u(this, M, Ke).call(this);
            break;
          }
          this[t] = Number(s), u(this, M, ji).call(this), u(this, M, Ke).call(this);
          break;
        case "steppers": {
          const o = s !== null && s !== "false";
          u(this, M, Uf).call(this, o);
          break;
        }
        case "precision":
          g(this, Ch, s !== null ? Number(s) : 2), this.input.value = u(this, M, Qi).call(this, this.value), u(this, M, Ke).call(this);
          break;
        case "name":
          this[t] = this.input[t] = s, this.input.setAttribute("name", s);
          break;
        case "placeholder":
          this.placeholder = s ?? "", this.input.placeholder = this.placeholder;
          break;
        case "aria-label":
        case "aria-labelledby":
        case "aria-describedby":
        case "aria-invalid":
        case "aria-required":
          u(this, M, Hf).call(this);
          break;
        default:
          this[t] = this.input[t] = s;
          break;
      }
  }
};
Ml = new WeakMap(), Il = new WeakMap(), Rl = new WeakMap(), kh = new WeakMap(), io = new WeakMap(), so = new WeakMap(), no = new WeakMap(), ro = new WeakMap(), oo = new WeakMap(), Zg = new WeakMap(), Dl = new WeakMap(), as = new WeakMap(), Ah = new WeakMap(), $h = new WeakMap(), Zl = new WeakMap(), Ch = new WeakMap(), lo = new WeakMap(), Ne = new WeakMap(), ao = new WeakMap(), rr = new WeakMap(), Xg = new WeakMap(), rd = new WeakMap(), M = new WeakSet(), Cb = function(t) {
  return (t || "").split(",").map((i) => i.trim().toLowerCase()).filter(Boolean);
}, Jw = function(t) {
  const i = (t || "").trim();
  return i ? (l(this, $h) ?? []).includes(i.toLowerCase()) ? "" : i : "";
}, Gf = function() {
  g(this, as, u(this, M, Jw).call(this, l(this, Ah)));
}, Uf = function(t) {
  t && !l(this, Ne) ? (g(this, Ne, document.createElement("span")), l(this, Ne).className = "fig-steppers", l(this, Ne).innerHTML = '<button class="fig-stepper-up" tabindex="-1" aria-label="Increase"></button><button class="fig-stepper-down" tabindex="-1" aria-label="Decrease"></button>', l(this, Ne).addEventListener("pointerdown", (i) => {
    i.preventDefault(), i.stopPropagation();
    const s = i.target.closest("button");
    if (!s || this.disabled || s.disabled) return;
    const r = s.classList.contains("fig-stepper-up") ? 1 : -1;
    u(this, M, tS).call(this, r), this.input.focus();
  }), this.append(l(this, Ne))) : !t && l(this, Ne) && (l(this, Ne).remove(), g(this, Ne, null)), u(this, M, ji).call(this);
}, ji = function() {
  if (!l(this, Ne)) return;
  const t = l(this, Ne).querySelector(".fig-stepper-up"), i = l(this, Ne).querySelector(".fig-stepper-down");
  if (!t || !i) return;
  const s = this.input ? u(this, M, Dr).call(this, this.input.value) : this.value, r = s !== "" && s !== null && s !== void 0 ? Number(s) / (this.transform || 1) : Number(this.value), o = Number.isFinite(r), a = !!this.disabled, h = o && typeof this.min == "number" && r <= this.min, c = o && typeof this.max == "number" && r >= this.max;
  t.disabled = a || c, i.disabled = a || h;
}, tS = function(t) {
  const i = this.step || 1;
  let s = u(this, M, Dr).call(this, this.input.value), r = (s !== "" ? Number(s) / (this.transform || 1) : 0) + i * t;
  r = u(this, M, qo).call(this, r, !1), this.value = r, this.input.value = u(this, M, Qi).call(this, this.value), u(this, M, ji).call(this), u(this, M, Ke).call(this), this.dispatchEvent(
    new CustomEvent("input", { detail: this.value, bubbles: !0 })
  ), this.dispatchEvent(
    new CustomEvent("change", { detail: this.value, bubbles: !0 })
  );
}, Pb = function() {
  const t = this.querySelector("input");
  if (t) return t;
  const i = document.createElement("input");
  return i.type = "text", i.inputMode = "decimal", i.setAttribute("data-generated", "input-control"), this.name && (i.name = this.name), i.placeholder = this.placeholder, i.value = u(this, M, Qi).call(this, this.value), this.insertBefore(i, this.querySelector('[slot="append"]')), i;
}, eS = function(t) {
  const i = t.target?.closest?.("[slot]");
  !i || i.parentElement !== this || this.focus();
}, iS = function() {
  l(this, ao)?.disconnect(), g(this, ao, new MutationObserver(() => u(this, M, sS).call(this))), l(this, ao).observe(this, {
    childList: !0,
    characterData: !0,
    subtree: !0
  });
}, sS = function() {
  l(this, rr) || g(this, rr, requestAnimationFrame(() => {
    g(this, rr, 0), this.isConnected && u(this, M, nS).call(this);
  }));
}, nS = function() {
  (!this.input || !this.contains(this.input)) && (this.input = u(this, M, Pb).call(this), this.input.addEventListener("change", l(this, io)), this.input.addEventListener("input", l(this, so)), this.input.addEventListener("focus", l(this, no)), this.input.addEventListener("blur", l(this, ro)), this.input.addEventListener("keydown", l(this, oo)));
  const t = this.hasAttribute("steppers") && this.getAttribute("steppers") !== "false";
  l(this, Ne) && !this.contains(l(this, Ne)) && g(this, Ne, null), u(this, M, Uf).call(this, t), u(this, M, Hf).call(this), u(this, M, Ke).call(this), tg(this);
}, Hf = function() {
  this.input && l(this, Xg).forEach((t) => {
    const i = this.getAttribute(t);
    i === null ? this.input.removeAttribute(t) : this.input.setAttribute(t, i);
  });
}, Ke = function() {
  if (!this.input) return;
  this.input.setAttribute("role", "spinbutton"), typeof this.min == "number" ? this.input.setAttribute("aria-valuemin", String(this.min)) : this.input.removeAttribute("aria-valuemin"), typeof this.max == "number" ? this.input.setAttribute("aria-valuemax", String(this.max)) : this.input.removeAttribute("aria-valuemax");
  const t = this.value === "" ? null : Number(this.value);
  Number.isFinite(t) ? (this.input.setAttribute("aria-valuenow", String(t)), this.input.setAttribute("aria-valuetext", u(this, M, Qi).call(this, this.value))) : (this.input.removeAttribute("aria-valuenow"), this.input.removeAttribute("aria-valuetext"));
}, Dr = function(t) {
  if (!t) return "";
  if (!l(this, as)) {
    let r = t.replace(/[^\d.-]/g, "");
    const o = r.split(".");
    return o.length > 2 && (r = o[0] + "." + o.slice(1).join("")), r;
  }
  let i = t.replace(l(this, as), "").trim();
  i = i.replace(/[^\d.-]/g, "");
  const s = i.split(".");
  return s.length > 2 && (i = s[0] + "." + s.slice(1).join("")), i;
}, Qi = function(t) {
  if (t === "" || t === null || t === void 0)
    return "";
  let i = Number(t) * (this.transform || 1);
  return isNaN(i) ? "" : (i = u(this, M, Jf).call(this, i), l(this, as) ? l(this, Zl) === "prefix" ? l(this, as) + i : i + l(this, as) : i.toString());
}, eQ = function(t) {
  if (t === "" || t === null || t === void 0) return "";
  let i = Number(t) * (this.transform || 1);
  return i = u(this, M, Jf).call(this, i), i.toString();
}, rS = function(t) {
  g(this, lo, !0), setTimeout(() => {
    const i = t.target.value;
    if (i && l(this, as))
      if (l(this, Zl) === "prefix")
        t.target.setSelectionRange(l(this, as).length, i.length);
      else {
        const s = i.indexOf(l(this, as));
        s > -1 && t.target.setSelectionRange(0, s);
      }
  }, 0);
}, oS = function(t) {
  g(this, lo, !1);
  let i = u(this, M, Dr).call(this, t.target.value);
  if (i !== "") {
    let s = Number(i) / (this.transform || 1);
    s = u(this, M, qo).call(this, s, !1), this.value = s, t.target.value = u(this, M, Qi).call(this, this.value);
  } else
    this.value = "", t.target.value = "";
  u(this, M, ji).call(this), u(this, M, Ke).call(this), this.dispatchEvent(
    new CustomEvent("change", { detail: this.value, bubbles: !0 })
  );
}, lS = function(t) {
  if (this.disabled || t.key !== "ArrowUp" && t.key !== "ArrowDown") return;
  t.preventDefault();
  const i = this.step || 1, s = t.shiftKey ? 10 : 1, r = i * s * (t.key === "ArrowUp" ? 1 : -1);
  let o = u(this, M, Dr).call(this, this.input.value), a = (o !== "" ? Number(o) / (this.transform || 1) : 0) + r;
  a = u(this, M, qo).call(this, a, !1), this.value = a, this.input.value = u(this, M, Qi).call(this, this.value), u(this, M, ji).call(this), u(this, M, Ke).call(this), this.dispatchEvent(
    new CustomEvent("input", { detail: this.value, bubbles: !0 })
  ), this.dispatchEvent(
    new CustomEvent("change", { detail: this.value, bubbles: !0 })
  );
}, aS = function(t) {
  let i = u(this, M, Dr).call(this, t.target.value);
  i !== "" ? this.value = Number(i) / (this.transform || 1) : this.value = "", u(this, M, ji).call(this), u(this, M, Ke).call(this), this.dispatchEvent(
    new CustomEvent("input", { detail: this.value, bubbles: !0 })
  );
}, hS = function(t) {
  t.stopPropagation();
  let i = u(this, M, Dr).call(this, t.target.value);
  if (i !== "") {
    let s = Number(i) / (this.transform || 1);
    s = u(this, M, qo).call(this, s, !1), this.value = s, t.target.value = u(this, M, Qi).call(this, this.value);
  } else
    this.value = "", t.target.value = "";
  u(this, M, ji).call(this), u(this, M, Ke).call(this), this.dispatchEvent(
    new CustomEvent("input", { detail: this.value, bubbles: !0 })
  ), this.dispatchEvent(
    new CustomEvent("change", { detail: this.value, bubbles: !0 })
  );
}, cS = function(t) {
  if (this.disabled) return;
  if (t.buttons === 0) {
    u(this, M, Kf).call(this);
    return;
  }
  let i = (this.step || 1) * t.movementX, s = u(this, M, Dr).call(this, this.input.value), r = Number(s) / (this.transform || 1) + i;
  r = u(this, M, qo).call(this, r, !1), this.value = r, this.input.value = u(this, M, Qi).call(this, this.value), u(this, M, ji).call(this), u(this, M, Ke).call(this), this.dispatchEvent(
    new CustomEvent("input", { detail: this.value, bubbles: !0 })
  ), this.dispatchEvent(
    new CustomEvent("change", { detail: this.value, bubbles: !0 })
  );
}, uS = function(t) {
  this.disabled || (t.altKey || t.target.closest("[slot]")) && (g(this, lo, !0), this.input.style.cursor = this.style.cursor = document.body.style.cursor = "ew-resize", this.style.userSelect = "none", window.addEventListener("pointermove", l(this, Ml)), window.addEventListener("pointerup", l(this, Il)), window.addEventListener("blur", l(this, Rl)));
}, Kf = function(t) {
  g(this, lo, !1), this.input.style.cursor = this.style.cursor = document.body.style.cursor = "", this.style.userSelect = "all", window.removeEventListener("pointermove", l(this, Ml)), window.removeEventListener("pointerup", l(this, Il)), window.removeEventListener("blur", l(this, Rl));
}, qo = function(t, i = !0) {
  let s = Number(t);
  return isNaN(s) ? "" : (typeof this.min == "number" && (s = Math.max(this.min, s)), typeof this.max == "number" && (s = Math.min(this.max, s)), s = u(this, M, Jf).call(this, s), s);
}, Jf = function(t) {
  const i = l(this, Ch) ?? 2, s = Math.pow(10, i), r = Math.round(t * s) / s;
  return Number.isInteger(r) ? r : parseFloat(r.toFixed(i));
}, O(Ru, rd, "px");
let $b = Ru;
customElements.define("fig-input-number", $b);
class iQ extends HTMLElement {
  constructor() {
    super();
  }
  connectedCallback() {
    this.src = this.getAttribute("src"), this.name = this.getAttribute("name"), this.initials = this.getInitials(this.name), this.setAttribute("initials", this.initials), this.setSrc(this.src), this.img = this.querySelector("img");
  }
  setSrc(e) {
    this.src = e, e && (this.innerHTML = `<img src="${this.src}" ${this.name ? `alt="${this.name}"` : ""} />`);
  }
  getInitials(e) {
    return e ? e.split(" ").map((t) => t[0]).join("") : "";
  }
  static get observedAttributes() {
    return ["src", "href", "name"];
  }
  attributeChangedCallback(e, t, i) {
    this[e] = i, e === "name" ? (this.img?.setAttribute("alt", i), this.name = i, this.initials = this.getInitials(this.name), this.setAttribute("initials", this.initials)) : e === "src" && (this.src = i, this.setSrc(this.src));
  }
}
customElements.define("fig-avatar", iQ);
var Ph, Rs, hs, ho, or, lr, co, mi, dS, Qb, fS, pS, gS, Tb;
class sQ extends HTMLElement {
  constructor() {
    super();
    O(this, mi);
    O(this, Ph, !1);
    O(this, Rs, null);
    O(this, hs, null);
    O(this, ho, null);
    O(this, or, null);
    O(this, lr, null);
    O(this, co, null);
    g(this, hs, u(this, mi, fS).bind(this)), g(this, ho, this.focus.bind(this)), g(this, or, u(this, mi, pS).bind(this)), g(this, lr, u(this, mi, gS).bind(this));
  }
  static get observedAttributes() {
    return ["label"];
  }
  connectedCallback() {
    queueMicrotask(() => {
      this.isConnected && (u(this, mi, Qb).call(this), u(this, mi, dS).call(this));
    });
  }
  disconnectedCallback() {
    l(this, co)?.disconnect(), g(this, co, null), this.label && rn.hide(this.label), this.label && l(this, hs) && this.label.removeEventListener("click", l(this, hs)), this.label && l(this, ho) && this.label.removeEventListener("click", l(this, ho)), this.label && l(this, or) && this.label.removeEventListener("pointerenter", l(this, or)), this.label && l(this, lr) && this.label.removeEventListener("pointerleave", l(this, lr)), l(this, Rs) && l(this, hs) && l(this, Rs).removeEventListener("click", l(this, hs));
  }
  attributeChangedCallback(t, i, s) {
    switch (t) {
      case "label":
        this.label && (this.label.textContent = s, u(this, mi, Tb).call(this));
        break;
    }
  }
  focus() {
    if (!this.input || this.input.contains(document.activeElement)) return;
    const t = this.input.querySelectorAll("input, select, textarea");
    t.length === 1 ? (t[0].focus(), t[0].click()) : (this.input.focus(), t.length === 0 && this.input.click());
  }
}
Ph = new WeakMap(), Rs = new WeakMap(), hs = new WeakMap(), ho = new WeakMap(), or = new WeakMap(), lr = new WeakMap(), co = new WeakMap(), mi = new WeakSet(), dS = function() {
  l(this, co) || typeof MutationObserver > "u" || (g(this, co, new MutationObserver(() => {
    u(this, mi, Qb).call(this);
  })), l(this, co).observe(this, { childList: !0 }));
}, Qb = function() {
  const t = this.label, i = l(this, Rs);
  t?.removeEventListener("click", l(this, hs)), t?.removeEventListener("click", l(this, ho)), t?.removeEventListener("pointerenter", l(this, or)), t?.removeEventListener("pointerleave", l(this, lr)), i?.removeEventListener("click", l(this, hs)), this.label = this.querySelector(":scope>label"), this.input = Array.from(this.childNodes).find(
    (s) => s.nodeType === Node.ELEMENT_NODE && s.nodeName.toLowerCase().startsWith("fig-") && !(s instanceof Element && s.classList.contains("fig-field-chevron"))
  ), g(this, Ph, !!(this.input && "open" in this.input)), l(this, Ph) && this.label ? ((!l(this, Rs) || !l(this, Rs).isConnected) && (g(this, Rs, nn("chevron", {
    size: "small",
    className: "fig-field-chevron"
  })), this.insertBefore(l(this, Rs), this.label)), l(this, Rs).addEventListener("click", l(this, hs)), this.label.addEventListener("click", l(this, hs))) : this.input && this.label && this.label.addEventListener("click", l(this, ho)), this.input && this.label && !l(this, Ph) && u(this, mi, Tb).call(this), this.label && (this.label.removeEventListener("pointerenter", l(this, or)), this.label.addEventListener("pointerenter", l(this, or)), this.label.removeEventListener("pointerleave", l(this, lr)), this.label.addEventListener("pointerleave", l(this, lr)));
}, fS = function(t) {
  t.preventDefault(), t.stopPropagation(), this.input && typeof this.input.open < "u" && (this.input.open = !this.input.open);
}, pS = function() {
  !this.label || this.label.scrollWidth <= this.label.clientWidth || rn.show(this.label, this.label.textContent.trim());
}, gS = function() {
  this.label && rn.hide(this.label);
}, Tb = function() {
  if (!this.input || !this.label) return;
  const t = this.label.getAttribute("id") || Ss();
  this.label.setAttribute("id", t);
  const i = this.input.querySelectorAll("input, select, textarea");
  if (i.length === 1) {
    const s = i[0], r = s.getAttribute("id") || Ss();
    s.setAttribute("id", r), this.label.setAttribute("for", r), this.input.getAttribute("aria-labelledby") === t && this.input.removeAttribute("aria-labelledby"), s.hasAttribute("aria-labelledby") || s.setAttribute("aria-labelledby", t);
    return;
  }
  this.label.removeAttribute("for"), !this.input.hasAttribute("aria-label") && !this.input.hasAttribute("aria-labelledby") && this.input.setAttribute("aria-labelledby", t);
};
customElements.define("fig-field", sQ);
var Ds, _t, oe, Bt, le, Xl, zl, An, od, ld, ad, hd, cd, ar, ud, dd, j, Eb, rQ, mS, bS, OS, Lb, Mb, Xc, vS, Ib, tp, yS, xS, wS, Zr, SS, kS, Rb, AS, zc, $S, Db, _c, CS, ep, PS;
class nQ extends HTMLElement {
  constructor() {
    super();
    O(this, j);
    zt(this, "rgba");
    zt(this, "hex");
    O(this, Ds, 100);
    O(this, _t);
    O(this, oe);
    O(this, Bt);
    O(this, le);
    O(this, Xl, !1);
    O(this, zl, !1);
    O(this, An, null);
    O(this, od, u(this, j, yS).bind(this));
    O(this, ld, u(this, j, xS).bind(this));
    O(this, ad, u(this, j, wS).bind(this));
    O(this, hd, u(this, j, $S).bind(this));
    O(this, cd, u(this, j, SS).bind(this));
    O(this, ar, u(this, j, Rb).bind(this));
    O(this, ud, u(this, j, kS).bind(this));
    O(this, dd, u(this, j, Db).bind(this));
  }
  get alpha() {
    return this.getAttribute("alpha");
  }
  set alpha(t) {
    t == null || t === !1 ? this.removeAttribute("alpha") : this.setAttribute("alpha", String(t));
  }
  connectedCallback() {
    if (u(this, j, mS).call(this)) {
      u(this, j, bS).call(this);
      return;
    }
    u(this, j, Mb).call(this);
  }
  disconnectedCallback() {
    u(this, j, OS).call(this);
  }
  focus() {
    if (l(this, Bt)) {
      l(this, Bt).focus();
      return;
    }
    l(this, _t)?.focus();
  }
  static get observedAttributes() {
    return [
      "value",
      "style",
      "mode",
      "experimental",
      "alpha",
      "text",
      "disabled",
      "aria-label",
      "aria-labelledby",
      "aria-describedby",
      "aria-invalid",
      "aria-required"
    ];
  }
  get mode() {
    return this.getAttribute("mode");
  }
  set mode(t) {
    this.setAttribute("mode", t);
  }
  attributeChangedCallback(t, i, s) {
    if (i !== s)
      switch (t) {
        case "value":
          u(this, j, Zr).call(this, s), l(this, Bt) && l(this, Bt).setAttribute("value", this.value), l(this, _t) && (l(this, _t).setAttribute("background", this.hexOpaque), l(this, _t).setAttribute("alpha", this.rgba.a)), l(this, oe) && l(this, oe).setAttribute(
            "value",
            JSON.stringify({
              type: "solid",
              color: this.hexOpaque,
              opacity: l(this, Ds)
            })
          ), l(this, le) && l(this, le).setAttribute("value", l(this, Ds));
          break;
        case "mode":
          u(this, j, Xc).call(this);
          break;
        case "alpha":
        case "text":
          this.isConnected && u(this, j, Mb).call(this);
          break;
        case "disabled":
          u(this, j, PS).call(this);
          break;
        case "aria-label":
        case "aria-labelledby":
        case "aria-describedby":
        case "aria-invalid":
        case "aria-required":
          u(this, j, zc).call(this);
          break;
      }
  }
  rgbAlphaToHex({ r: t, g: i, b: s }, r = 1) {
    t = Math.max(0, Math.min(255, Math.round(t))), i = Math.max(0, Math.min(255, Math.round(i))), s = Math.max(0, Math.min(255, Math.round(s))), r = Math.max(0, Math.min(1, r));
    const o = t.toString(16).padStart(2, "0"), a = i.toString(16).padStart(2, "0"), h = s.toString(16).padStart(2, "0");
    if (r === 1)
      return `#${o}${a}${h}`.toUpperCase();
    const d = Math.round(r * 255).toString(16).padStart(2, "0");
    return `#${o}${a}${h}${d}`.toUpperCase();
  }
  convertToRGBA(t) {
    let i, s, r, o = 1;
    if (t.startsWith("#")) {
      let a = t.slice(1);
      a.length === 8 && (o = parseInt(a.slice(6), 16) / 255, a = a.slice(0, 6)), i = parseInt(a.slice(0, 2), 16), s = parseInt(a.slice(2, 4), 16), r = parseInt(a.slice(4, 6), 16);
    } else if (t.startsWith("rgba") || t.startsWith("rgb")) {
      let a = t.match(
        /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)/
      );
      a && (i = parseInt(a[1]), s = parseInt(a[2]), r = parseInt(a[3]), o = a[4] ? parseFloat(a[4]) : 1);
    } else if (t.startsWith("hsla") || t.startsWith("hsl")) {
      let a = t.match(
        /hsla?\((\d+),\s*(\d+)%,\s*(\d+)%(?:,\s*(\d+(?:\.\d+)?))?\)/
      );
      if (a) {
        let h = parseInt(a[1]) / 360, c = parseInt(a[2]) / 100, d = parseInt(a[3]) / 100;
        if (o = a[4] ? parseFloat(a[4]) : 1, c === 0)
          i = s = r = d;
        else {
          let f = (b, v, y) => (y < 0 && (y += 1), y > 1 && (y -= 1), y < 0.16666666666666666 ? b + (v - b) * 6 * y : y < 0.5 ? v : y < 0.6666666666666666 ? b + (v - b) * (0.6666666666666666 - y) * 6 : b), p = d < 0.5 ? d * (1 + c) : d + c - d * c, m = 2 * d - p;
          i = f(m, p, h + 1 / 3), s = f(m, p, h), r = f(m, p, h - 1 / 3);
        }
        i = Math.round(i * 255), s = Math.round(s * 255), r = Math.round(r * 255);
      }
    } else
      return null;
    return { r: i, g: s, b: r, a: o };
  }
}
Ds = new WeakMap(), _t = new WeakMap(), oe = new WeakMap(), Bt = new WeakMap(), le = new WeakMap(), Xl = new WeakMap(), zl = new WeakMap(), An = new WeakMap(), od = new WeakMap(), ld = new WeakMap(), ad = new WeakMap(), hd = new WeakMap(), cd = new WeakMap(), ar = new WeakMap(), ud = new WeakMap(), dd = new WeakMap(), j = new WeakSet(), Eb = function() {
  const t = {}, i = this.getAttribute("experimental");
  i && (t.experimental = i);
  for (const { name: s, value: r } of this.attributes)
    s.startsWith("picker-") && s !== "picker-anchor" && (t[s.slice(7)] = r);
  return t["dialog-position"] || (t["dialog-position"] = "left"), t;
}, rQ = function() {
  const t = u(this, j, Eb).call(this);
  return Object.entries(t).map(([i, s]) => `${i}="${s}"`).join(" ");
}, mS = function() {
  return this.getAttribute("text") !== "false" ? !!this.querySelector(":scope > .input-combo") : !!this.querySelector(":scope > fig-chit");
}, bS = function() {
  u(this, j, Zr).call(this, this.getAttribute("value")), g(this, _t, this.querySelector("fig-chit")), g(this, oe, this.querySelector("fig-fill-picker")), g(this, Bt, this.querySelector("fig-input-text:not([type=number])")), g(this, le, this.querySelector("fig-input-number")), l(this, Bt) && l(this, Bt).setAttribute(
    "value",
    this.hexOpaque.slice(1).toUpperCase()
  ), l(this, le) && l(this, le).setAttribute("value", String(l(this, Ds))), l(this, _t) && (l(this, _t).setAttribute("background", this.hexOpaque), l(this, _t).setAttribute("alpha", String(this.rgba.a))), u(this, j, zc).call(this), u(this, j, Lb).call(this);
}, OS = function() {
  l(this, _t) && (l(this, _t).removeEventListener(
    "pointerdown",
    l(this, od),
    { capture: !0 }
  ), l(this, _t).removeEventListener("click", l(this, ld), {
    capture: !0
  }), l(this, _t).querySelector('input[type="color"]')?.removeEventListener("keydown", l(this, ad)), l(this, _t).removeEventListener("input", l(this, hd))), l(this, Bt)?.removeEventListener("input", l(this, cd)), l(this, Bt)?.removeEventListener("change", l(this, ar)), l(this, le)?.removeEventListener("input", l(this, ud)), l(this, le)?.removeEventListener("change", l(this, ar)), l(this, oe)?.removeEventListener("input", l(this, dd)), l(this, oe)?.removeEventListener("change", l(this, ar));
}, Lb = function() {
  if (l(this, _t)) {
    l(this, _t).disabled = this.hasAttribute("disabled");
    const t = l(this, _t).querySelector('input[type="color"]');
    (l(this, Bt) || this.hasAttribute("swatch-disabled")) && t?.setAttribute("tabindex", "-1"), this.hasAttribute("swatch-disabled") && (t?.setAttribute("disabled", ""), t && (t.style.pointerEvents = "none")), l(this, _t).addEventListener(
      "pointerdown",
      l(this, od),
      { capture: !0 }
    ), l(this, _t).addEventListener("click", l(this, ld), {
      capture: !0
    }), t?.addEventListener("keydown", l(this, ad)), l(this, _t).addEventListener("input", l(this, hd));
  }
  l(this, Bt) && (l(this, Bt).addEventListener("input", l(this, cd)), l(this, Bt).addEventListener("change", l(this, ar))), l(this, le) && (l(this, le).addEventListener("input", l(this, ud)), l(this, le).addEventListener("change", l(this, ar))), l(this, oe) && (l(this, oe).addEventListener("input", l(this, dd)), l(this, oe).addEventListener("change", l(this, ar)));
}, Mb = function() {
  u(this, j, Zr).call(this, this.getAttribute("value"));
  const t = this.getAttribute("alpha") !== "false", s = l(this, j, ep) ? " disabled" : "";
  let r = "";
  if (this.getAttribute("text") !== "false") {
    let a = `<fig-input-text 
        type="text"
        placeholder="000000"
        value="${this.hexOpaque.slice(1).toUpperCase()}"${s}>
      </fig-input-text>`;
    t && (a += `<fig-tooltip text="Opacity">
                    <fig-input-number 
                        placeholder="##" 
                        min="0"
                        max="100"
                        value="${l(this, Ds)}"
                        units="%"${s}>
                    </fig-input-number>
                </fig-tooltip>`);
    let h = "";
    h = `<fig-chit background="${this.hexOpaque}" alpha="${this.rgba.a}"${s}></fig-chit>`, r = `<div class="input-combo">
                ${h}
                ${a}
            </div>`;
  } else
    r = `<fig-chit background="${this.hexOpaque}" alpha="${this.rgba.a}"${s}></fig-chit>`;
  if (this.innerHTML = r, g(this, _t, this.querySelector("fig-chit")), g(this, oe, this.querySelector("fig-fill-picker")), g(this, Bt, this.querySelector("fig-input-text:not([type=number])")), g(this, le, this.querySelector("fig-input-number")), u(this, j, zc).call(this), l(this, Bt)) {
    const a = this.rgbAlphaToHex(this.rgba, 1);
    l(this, Bt).value = a.slice(1).toUpperCase(), l(this, _t) && (l(this, _t).background = a);
  }
  u(this, j, Lb).call(this);
}, Xc = function() {
  if (l(this, oe)) {
    for (const [t, i] of Object.entries(u(this, j, Eb).call(this)))
      l(this, oe).setAttribute(t, i);
    l(this, oe).setAttribute("mode", "solid"), this.getAttribute("alpha") !== "false" ? l(this, oe).removeAttribute("alpha") : l(this, oe).setAttribute("alpha", "false"), this.hasAttribute("disabled") ? l(this, oe).setAttribute("disabled", "") : l(this, oe).removeAttribute("disabled"), l(this, oe).anchorElement = this, l(this, oe).setAttribute(
      "value",
      JSON.stringify({
        type: "solid",
        color: this.hexOpaque,
        opacity: l(this, Ds)
      })
    );
  }
}, vS = function() {
  if (!Ba()) return null;
  if (l(this, oe)?.isConnected)
    return u(this, j, Xc).call(this), l(this, oe);
  const t = document.createElement("fig-fill-picker");
  return t.innerHTML = "<span hidden></span>", t.addEventListener("input", u(this, j, Db).bind(this)), t.addEventListener("change", u(this, j, Rb).bind(this)), this.appendChild(t), g(this, oe, t), u(this, j, Xc).call(this), t;
}, Ib = function() {
  if (this.hasAttribute("disabled") || this.hasAttribute("swatch-disabled")) return !1;
  const t = u(this, j, vS).call(this);
  return t ? (requestAnimationFrame(() => t.open?.()), !0) : !1;
}, tp = function(t) {
  t.preventDefault(), t.stopPropagation(), t.stopImmediatePropagation?.();
}, yS = function(t) {
  Ba() && (this.hasAttribute("disabled") || this.hasAttribute("swatch-disabled") || (g(this, zl, !0), g(this, Xl, !0), l(this, An) && clearTimeout(l(this, An)), g(this, An, setTimeout(() => {
    g(this, Xl, !1), g(this, zl, !1), g(this, An, null);
  }, 500)), u(this, j, tp).call(this, t)));
}, xS = function(t) {
  l(this, Xl) && (g(this, Xl, !1), l(this, An) && (clearTimeout(l(this, An)), g(this, An, null)), u(this, j, tp).call(this, t), l(this, zl) && (g(this, zl, !1), u(this, j, Ib).call(this)));
}, wS = function(t) {
  t.key !== "Enter" && t.key !== " " || Ba() && u(this, j, Ib).call(this) && u(this, j, tp).call(this, t);
}, Zr = function(t) {
  const i = t || "#D9D9D9";
  this.rgba = this.convertToRGBA(i), this.value = this.rgbAlphaToHex(
    {
      r: isNaN(this.rgba.r) ? 0 : this.rgba.r,
      g: isNaN(this.rgba.g) ? 0 : this.rgba.g,
      b: isNaN(this.rgba.b) ? 0 : this.rgba.b
    },
    this.rgba.a
  ), this.hexWithAlpha = this.value.toUpperCase(), this.hexOpaque = this.hexWithAlpha.slice(0, 7), g(this, Ds, i.length > 7 ? (this.rgba.a * 100).toFixed(0) : 100), this.style.setProperty("--alpha", this.rgba.a);
}, SS = function(t) {
  t.stopPropagation();
  let i = t.target.value.replace("#", "");
  u(this, j, Zr).call(this, "#" + i), l(this, le) && l(this, le).setAttribute("value", l(this, Ds)), l(this, _t) && l(this, _t).setAttribute("background", this.hexOpaque), u(this, j, _c).call(this);
}, kS = function(t) {
  t.stopPropagation();
  const i = Number(t.target.value) || 0, r = Math.round(i / 100 * 255).toString(16).padStart(2, "0");
  u(this, j, Zr).call(this, this.hexOpaque + r), l(this, _t) && l(this, _t).setAttribute("alpha", this.rgba.a), l(this, oe) && l(this, oe).setAttribute(
    "value",
    JSON.stringify({
      type: "solid",
      color: this.hexOpaque,
      opacity: l(this, Ds)
    })
  ), u(this, j, _c).call(this);
}, Rb = function(t) {
  t.stopPropagation(), u(this, j, CS).call(this);
}, AS = function() {
  return this.getAttribute("aria-label") || "Color";
}, zc = function() {
  this.hasAttribute("role") || this.setAttribute("role", "group"), l(this, j, ep) ? this.setAttribute("aria-disabled", "true") : this.removeAttribute("aria-disabled");
  const t = this.getAttribute("aria-describedby"), i = this.getAttribute("aria-invalid"), s = this.getAttribute("aria-required"), r = this.getAttribute("aria-labelledby"), o = u(this, j, AS).call(this);
  if (l(this, Bt) && (l(this, Bt).setAttribute("aria-label", `${o} hex color`), t ? l(this, Bt).setAttribute("aria-describedby", t) : l(this, Bt).removeAttribute("aria-describedby"), i ? l(this, Bt).setAttribute("aria-invalid", i) : l(this, Bt).removeAttribute("aria-invalid"), s ? l(this, Bt).setAttribute("aria-required", s) : l(this, Bt).removeAttribute("aria-required")), l(this, le) && (l(this, le).setAttribute("aria-label", `${o} opacity`), t ? l(this, le).setAttribute("aria-describedby", t) : l(this, le).removeAttribute("aria-describedby"), i ? l(this, le).setAttribute("aria-invalid", i) : l(this, le).removeAttribute("aria-invalid"), s ? l(this, le).setAttribute("aria-required", s) : l(this, le).removeAttribute("aria-required")), !l(this, Bt)) {
    const a = l(this, _t)?.querySelector('input[type="color"]');
    if (!a) return;
    r ? (a.setAttribute("aria-labelledby", r), a.removeAttribute("aria-label")) : (a.setAttribute("aria-label", o), a.removeAttribute("aria-labelledby")), t ? a.setAttribute("aria-describedby", t) : a.removeAttribute("aria-describedby");
  }
}, $S = function(t) {
  t.stopPropagation(), u(this, j, Zr).call(this, t.target.value), l(this, Bt) && l(this, Bt).setAttribute(
    "value",
    this.hexOpaque.slice(1).toUpperCase()
  ), u(this, j, _c).call(this);
}, Db = function(t) {
  t.stopPropagation();
  const i = t.detail;
  if (i && i.color) {
    let s = i.color;
    if (i.alpha !== void 0) {
      const r = Math.round(i.alpha * 255).toString(16).padStart(2, "0");
      s = i.color + r;
    }
    u(this, j, Zr).call(this, s), l(this, Bt) && l(this, Bt).setAttribute(
      "value",
      this.hexOpaque.slice(1).toUpperCase()
    ), l(this, le) && i.alpha !== void 0 && l(this, le).setAttribute("value", Math.round(i.alpha * 100)), l(this, _t) && (l(this, _t).setAttribute("background", this.hexOpaque), l(this, _t).setAttribute("alpha", this.rgba.a)), u(this, j, _c).call(this);
  }
}, _c = function() {
  this.dispatchEvent(
    new CustomEvent("input", {
      bubbles: !0,
      cancelable: !0,
      detail: { value: this.value, hex: this.hex, rgba: this.rgba }
    })
  );
}, CS = function() {
  this.dispatchEvent(
    new CustomEvent("change", {
      bubbles: !0,
      cancelable: !0,
      detail: { value: this.value, hex: this.hex, rgba: this.rgba }
    })
  );
}, ep = function() {
  return this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false";
}, PS = function() {
  const t = l(this, j, ep);
  for (const i of [l(this, _t), l(this, Bt), l(this, le)])
    i && (t ? i.setAttribute("disabled", "") : i.removeAttribute("disabled"));
  u(this, j, zc).call(this), l(this, oe) && u(this, j, Xc).call(this);
};
customElements.define("fig-input-color", nQ);
const oQ = [
  "srgb",
  "srgb-linear",
  "display-p3",
  "oklab",
  "oklch"
], lQ = [
  "shorter",
  "longer",
  "increasing",
  "decreasing"
];
function Zu(n) {
  const e = { ...n ?? {} };
  let t = String(
    e.interpolationSpace ?? "srgb"
  ).toLowerCase();
  oQ.includes(t) || (t = "srgb"), e.interpolationSpace = t;
  const i = String(
    e.hueInterpolation ?? "shorter"
  ).toLowerCase();
  return e.hueInterpolation = lQ.includes(i) ? i : "shorter", e;
}
function QS(n) {
  const e = Zu(n), t = {
    ...e,
    interpolationSpace: e.interpolationSpace
  };
  return e.interpolationSpace === "oklch" ? t.hueInterpolation = e.hueInterpolation : delete t.hueInterpolation, t;
}
function TS(n) {
  const e = Zu(n);
  return e.interpolationSpace === "srgb" ? "" : e.interpolationSpace === "oklch" ? `in oklch ${e.hueInterpolation} hue` : `in ${e.interpolationSpace}`;
}
function rc(n) {
  const e = n.replace(/^#/, "");
  return {
    r: parseInt(e.substring(0, 2), 16),
    g: parseInt(e.substring(2, 4), 16),
    b: parseInt(e.substring(4, 6), 16)
  };
}
function Kn(n) {
  const e = n / 255;
  return e <= 0.04045 ? e / 12.92 : Math.pow((e + 0.055) / 1.055, 2.4);
}
function ja(n) {
  const e = n <= 31308e-7 ? 12.92 * n : 1.055 * Math.pow(n, 0.4166666666666667) - 0.055;
  return Math.round(Math.max(0, Math.min(1, e)) * 255);
}
function uf(n, e, t) {
  const i = Kn(n), s = Kn(e), r = Kn(t), o = Math.cbrt(
    0.4122214708 * i + 0.5363325363 * s + 0.0514459929 * r
  ), a = Math.cbrt(
    0.2119034982 * i + 0.6806995451 * s + 0.1073969566 * r
  ), h = Math.cbrt(
    0.0883024619 * i + 0.2817188376 * s + 0.6299787005 * r
  );
  return {
    l: 0.2104542553 * o + 0.793617785 * a - 0.0040720468 * h,
    a: 1.9779984951 * o - 2.428592205 * a + 0.4505937099 * h,
    b: 0.0259040371 * o + 0.7827717662 * a - 0.808675766 * h
  };
}
function R1(n, e, t) {
  const i = n + 0.3963377774 * e + 0.2158037573 * t, s = n - 0.1055613458 * e - 0.0638541728 * t, r = n - 0.0894841775 * e - 1.291485548 * t, o = i * i * i, a = s * s * s, h = r * r * r;
  return {
    r: ja(4.0767416621 * o - 3.3077115913 * a + 0.2309699292 * h),
    g: ja(-1.2684380046 * o + 2.6097574011 * a - 0.3413193965 * h),
    b: ja(-0.0041960863 * o - 0.7034186147 * a + 1.707614701 * h)
  };
}
function D1(n, e, t) {
  return {
    l: n,
    c: Math.sqrt(e * e + t * t),
    h: Math.atan2(t, e) * 180 / Math.PI
  };
}
function aQ(n, e, t) {
  const i = t * Math.PI / 180;
  return { l: n, a: e * Math.cos(i), b: e * Math.sin(i) };
}
function hQ(n, e, t, i) {
  let s = (n % 360 + 360) % 360, o = (e % 360 + 360) % 360 - s;
  switch (i) {
    case "longer":
      o > 0 && o < 180 ? o -= 360 : o < 0 && o > -180 ? o += 360 : o === 0 && (o = 0);
      break;
    case "increasing":
      o < 0 && (o += 360);
      break;
    case "decreasing":
      o > 0 && (o -= 360);
      break;
    default:
      o > 180 ? o -= 360 : o < -180 && (o += 360);
      break;
  }
  return ((s + o * t) % 360 + 360) % 360;
}
function cQ(n, e, t, i) {
  const s = [...n].sort((x, k) => x.position - k.position), r = e * 100;
  if (s.length === 0) return "#888888";
  if (r <= s[0].position) return s[0].color;
  if (r >= s[s.length - 1].position)
    return s[s.length - 1].color;
  let o = 0;
  for (; o < s.length - 1 && s[o + 1].position < r; ) o++;
  const a = s[o], h = s[o + 1], c = h.position - a.position, d = c > 0 ? (r - a.position) / c : 0, f = rc(a.color), p = rc(h.color);
  let m, b, v;
  const y = t || "oklab";
  if (y === "srgb-linear") {
    const x = Kn(f.r), k = Kn(f.g), A = Kn(f.b), I = Kn(p.r), C = Kn(p.g), T = Kn(p.b);
    m = ja(x + (I - x) * d), b = ja(k + (C - k) * d), v = ja(A + (T - A) * d);
  } else if (y === "oklch") {
    const x = uf(f.r, f.g, f.b), k = uf(p.r, p.g, p.b), A = D1(x.l, x.a, x.b), I = D1(k.l, k.a, k.b), C = A.l + (I.l - A.l) * d, T = A.c + (I.c - A.c) * d, Z = hQ(
      A.h,
      I.h,
      d,
      i || "shorter"
    ), et = aQ(C, T, Z), K = R1(et.l, et.a, et.b);
    m = K.r, b = K.g, v = K.b;
  } else {
    const x = uf(f.r, f.g, f.b), k = uf(p.r, p.g, p.b), A = x.l + (k.l - x.l) * d, I = x.a + (k.a - x.a) * d, C = x.b + (k.b - x.b) * d, T = R1(A, I, C);
    m = T.r, b = T.g, v = T.b;
  }
  return `#${m.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}${v.toString(16).padStart(2, "0")}`.toUpperCase();
}
var _e, be, Ae, ai, de, ti, yi, Wi, Gi, wt, Zb, ES, LS, MS, Xb, ip, zb, IS, _b, RS, ka, Fb, Aa, $a;
class uQ extends HTMLElement {
  constructor() {
    super();
    O(this, wt);
    O(this, _e, "solid");
    O(this, be);
    O(this, Ae);
    O(this, ai);
    // Fill data storage
    O(this, de, { color: "#D9D9D9", alpha: 1 });
    O(this, ti, {
      type: "linear",
      angle: 180,
      interpolationSpace: "srgb",
      hueInterpolation: "shorter",
      stops: [
        { position: 0, color: "#D9D9D9", opacity: 100 },
        { position: 100, color: "#737373", opacity: 100 }
      ]
    });
    O(this, yi, { url: null, scaleMode: "fill", scale: 50, opacity: 1 });
    O(this, Wi, { url: null, scaleMode: "fill", opacity: 1 });
    O(this, Gi, { snapshot: null, opacity: 1 });
  }
  static get observedAttributes() {
    return [
      "value",
      "disabled",
      "mode",
      "experimental",
      "alpha",
      "aria-label",
      "aria-describedby",
      "aria-invalid",
      "aria-required"
    ];
  }
  connectedCallback() {
    this.hasAttribute("role") || this.setAttribute("role", "group"), u(this, wt, Zb).call(this), u(this, wt, zb).call(this);
  }
  disconnectedCallback() {
    g(this, be, null), g(this, Ae, null), g(this, ai, null);
  }
  get value() {
    switch (l(this, _e)) {
      case "solid":
        return {
          type: "solid",
          color: l(this, de).color,
          alpha: l(this, de).alpha,
          opacity: Math.round(l(this, de).alpha * 100)
          // FigFillPicker expects opacity 0-100
        };
      case "gradient":
        return {
          type: "gradient",
          gradient: QS(l(this, ti))
        };
      case "image":
        return {
          type: "image",
          image: { ...l(this, yi) }
        };
      case "video":
        return {
          type: "video",
          video: { ...l(this, Wi) }
        };
      case "webcam":
        return {
          type: "webcam",
          webcam: { ...l(this, Gi) }
        };
      default:
        return { type: l(this, _e) };
    }
  }
  set value(t) {
    typeof t == "string" ? this.setAttribute("value", t) : this.setAttribute("value", JSON.stringify(t));
  }
  attributeChangedCallback(t, i, s) {
    if (i !== s)
      switch (t) {
        case "value":
          const r = l(this, _e);
          u(this, wt, Zb).call(this), l(this, be) && (l(this, _e) !== r ? u(this, wt, zb).call(this) : (u(this, wt, ka).call(this), u(this, wt, _b).call(this)));
          break;
        case "disabled":
          u(this, wt, Xb).call(this);
          break;
        case "mode":
        case "experimental":
          l(this, be) && (s ? l(this, be).setAttribute(t, s) : l(this, be).removeAttribute(t));
          break;
        case "aria-label":
        case "aria-describedby":
        case "aria-invalid":
        case "aria-required":
          u(this, wt, ip).call(this);
          break;
      }
  }
}
_e = new WeakMap(), be = new WeakMap(), Ae = new WeakMap(), ai = new WeakMap(), de = new WeakMap(), ti = new WeakMap(), yi = new WeakMap(), Wi = new WeakMap(), Gi = new WeakMap(), wt = new WeakSet(), Zb = function() {
  const t = this.getAttribute("value");
  if (t)
    try {
      const i = JSON.parse(t);
      switch (i.type && g(this, _e, i.type), l(this, _e)) {
        case "solid":
          i.color && (l(this, de).color = i.color), i.alpha !== void 0 && (l(this, de).alpha = i.alpha), i.opacity !== void 0 && (l(this, de).alpha = i.opacity / 100);
          break;
        case "gradient":
          i.gradient && g(this, ti, Zu({
            ...l(this, ti),
            ...i.gradient
          }));
          break;
        case "image":
          i.image && g(this, yi, { ...l(this, yi), ...i.image });
          break;
        case "video":
          i.video && g(this, Wi, { ...l(this, Wi), ...i.video });
          break;
        case "webcam":
          i.webcam && g(this, Gi, { ...l(this, Gi), ...i.webcam }), i.opacity !== void 0 && (l(this, Gi).opacity = i.opacity);
          break;
      }
    } catch {
      if (t.startsWith("#") && (g(this, _e, "solid"), l(this, de).color = t.slice(0, 7), t.length > 7)) {
        const s = t.slice(7, 9);
        l(this, de).alpha = parseInt(s, 16) / 255;
      }
    }
}, ES = function() {
  const t = {}, i = this.getAttribute("mode");
  i && (t.mode = i);
  const s = this.getAttribute("experimental");
  s && (t.experimental = s);
  const r = this.getAttribute("alpha");
  r && (t.alpha = r);
  for (const { name: o, value: a } of this.attributes)
    o.startsWith("picker-") && o !== "picker-anchor" && (t[o.slice(7)] = a);
  return t["dialog-position"] || (t["dialog-position"] = "left"), Object.entries(t).map(([o, a]) => `${o}="${a}"`).join(" ");
}, LS = function() {
  switch (l(this, _e)) {
    case "solid":
      return l(this, de).color;
    case "gradient": {
      const i = [...l(this, ti).stops].sort(
        (s, r) => s.position - r.position
      ).map((s) => {
        const r = (s.opacity ?? 100) / 100;
        if (r >= 1) return `${s.color} ${s.position}%`;
        const { r: o, g: a, b: h } = rc(s.color);
        return `rgba(${o}, ${a}, ${h}, ${r}) ${s.position}%`;
      }).join(", ");
      return `linear-gradient(${l(this, ti).angle}deg ${TS(l(this, ti))}, ${i})`;
    }
    case "image":
      return l(this, yi).url ? `url(${l(this, yi).url})` : "#D9D9D9";
    default:
      return "#D9D9D9";
  }
}, MS = function() {
  switch (l(this, _e)) {
    case "solid":
      return l(this, de).alpha;
    case "image":
      return l(this, yi).opacity ?? 1;
    case "video":
      return l(this, Wi).opacity ?? 1;
    case "webcam":
      return l(this, Gi).opacity ?? 1;
    default:
      return 1;
  }
}, Xb = function() {
  const t = this.hasAttribute("disabled");
  this.setAttribute("aria-disabled", t ? "true" : "false");
  for (const i of [
    l(this, be),
    l(this, Ae),
    l(this, ai)
  ])
    i && (t ? i.setAttribute("disabled", "") : i.removeAttribute("disabled"));
}, ip = function() {
  this.hasAttribute("role") || this.setAttribute("role", "group"), u(this, wt, Xb).call(this);
  const t = this.getAttribute("aria-label") || "Fill", i = this.getAttribute("aria-describedby"), s = this.getAttribute("aria-invalid"), r = this.getAttribute("aria-required"), o = (a, h) => {
    a && (a.setAttribute("aria-label", h), i ? a.setAttribute("aria-describedby", i) : a.removeAttribute("aria-describedby"), s ? a.setAttribute("aria-invalid", s) : a.removeAttribute("aria-invalid"), r ? a.setAttribute("aria-required", r) : a.removeAttribute("aria-required"));
  };
  o(l(this, be), `${t} picker`), o(l(this, ai), `${t} hex color`), o(l(this, Ae), `${t} opacity`);
}, zb = function() {
  const t = this.hasAttribute("disabled"), i = JSON.stringify(this.value), s = this.getAttribute("alpha") !== "false", r = (h) => s ? `<fig-tooltip text="Opacity">
            <fig-input-number 
              class="fig-input-fill-opacity"
              placeholder="##" 
              min="0"
              max="100"
              value="${h}"
              units="%"
              ${t ? "disabled" : ""}>
            </fig-input-number>
          </fig-tooltip>` : "";
  let o = "";
  switch (l(this, _e)) {
    case "solid":
      o = `
          <fig-input-text 
            type="text"
            class="fig-input-fill-hex"
            placeholder="000000"
            value="${l(this, de).color.slice(1).toUpperCase()}"
            ${t ? "disabled" : ""}>
          </fig-input-text>
          ${r(Math.round(l(this, de).alpha * 100))}`;
      break;
    case "gradient": {
      o = `
          <label class="fig-input-fill-label">${l(this, ti).type.charAt(0).toUpperCase() + l(this, ti).type.slice(1)}</label>
          ${r(100)}`;
      break;
    }
    case "image":
      o = `
          <label class="fig-input-fill-label">Image</label>
          ${r(Math.round((l(this, yi).opacity ?? 1) * 100))}`;
      break;
    case "video":
      o = `
          <label class="fig-input-fill-label">Video</label>
          ${r(Math.round((l(this, Wi).opacity ?? 1) * 100))}`;
      break;
    case "webcam":
      o = `
          <label class="fig-input-fill-label">Webcam</label>
          ${r(Math.round((l(this, Gi).opacity ?? 1) * 100))}`;
      break;
  }
  const a = u(this, wt, ES).call(this);
  this.innerHTML = `
      <div class="input-combo">
        <fig-fill-picker ${a} value='${i}' ${t ? "disabled" : ""}>
          <fig-chit background="${u(this, wt, LS).call(this)}" alpha="${u(this, wt, MS).call(this)}"${t ? " disabled" : ""}></fig-chit>
        </fig-fill-picker>
        ${o}
      </div>`, u(this, wt, IS).call(this);
}, IS = function() {
  g(this, be, this.querySelector("fig-fill-picker")), g(this, Ae, this.querySelector(".fig-input-fill-opacity")), g(this, ai, this.querySelector(".fig-input-fill-hex"));
  const t = this.querySelector(".fig-input-fill-label");
  if (u(this, wt, ip).call(this), t && l(this, be) && t.addEventListener("click", () => {
    const i = l(this, be).querySelector("fig-chit");
    i && i.click();
  }), l(this, be)) {
    const i = this.getAttribute("picker-anchor");
    if (!i || i === "self")
      l(this, be).anchorElement = this;
    else {
      const s = document.querySelector(i);
      s && (l(this, be).anchorElement = s);
    }
    l(this, be).addEventListener("input", (s) => {
      s.stopPropagation();
      const r = s.detail;
      if (!r) return;
      const o = r.type, a = o !== l(this, _e);
      switch (g(this, _e, o), o) {
        case "solid":
          l(this, de).color = r.color, l(this, de).alpha = r.alpha;
          break;
        case "gradient":
          r.gradient && g(this, ti, Zu({
            ...l(this, ti),
            ...r.gradient
          }));
          break;
        case "image":
          r.image && g(this, yi, r.image);
          break;
        case "video":
          r.video && g(this, Wi, r.video);
          break;
      }
      a ? u(this, wt, RS).call(this) : u(this, wt, _b).call(this), u(this, wt, Aa).call(this);
    }), l(this, be).addEventListener("change", (s) => {
      s.stopPropagation(), u(this, wt, $a).call(this);
    });
  }
  l(this, ai) && (l(this, ai).addEventListener("input", (i) => {
    i.stopPropagation();
    const s = "#" + i.target.value.replace("#", "");
    l(this, de).color = s, u(this, wt, ka).call(this), u(this, wt, Aa).call(this);
  }), l(this, ai).addEventListener("change", (i) => {
    i.stopPropagation(), u(this, wt, $a).call(this);
  })), l(this, Ae) && (l(this, Ae).addEventListener("input", (i) => {
    i.stopPropagation();
    const s = parseFloat(i.target.value), o = (isNaN(s) ? 100 : s) / 100;
    switch (l(this, _e)) {
      case "solid":
        l(this, de).alpha = o;
        break;
      case "gradient":
        break;
      case "image":
        l(this, yi).opacity = o;
        break;
      case "video":
        l(this, Wi).opacity = o;
        break;
      case "webcam":
        l(this, Gi).opacity = o;
        break;
    }
    u(this, wt, ka).call(this), u(this, wt, Fb).call(this, o), u(this, wt, Aa).call(this);
  }), l(this, Ae).addEventListener("change", (i) => {
    i.stopPropagation(), u(this, wt, $a).call(this);
  }));
}, _b = function() {
  switch (l(this, _e)) {
    case "solid":
      l(this, ai) && l(this, ai).setAttribute(
        "value",
        l(this, de).color.slice(1).toUpperCase()
      ), l(this, Ae) && l(this, Ae).setAttribute(
        "value",
        Math.round(l(this, de).alpha * 100)
      );
      break;
    case "gradient": {
      const t = this.querySelector(".fig-input-fill-label");
      if (t) {
        const i = l(this, ti).type.charAt(0).toUpperCase() + l(this, ti).type.slice(1);
        t.textContent = i;
      }
      break;
    }
    case "image":
      l(this, Ae) && l(this, Ae).setAttribute(
        "value",
        Math.round((l(this, yi).opacity ?? 1) * 100)
      );
      break;
    case "video":
      l(this, Ae) && l(this, Ae).setAttribute(
        "value",
        Math.round((l(this, Wi).opacity ?? 1) * 100)
      );
      break;
    case "webcam":
      l(this, Ae) && l(this, Ae).setAttribute(
        "value",
        Math.round((l(this, Gi).opacity ?? 1) * 100)
      );
      break;
  }
}, RS = function() {
  const t = this.hasAttribute("disabled"), i = this.querySelector(".input-combo");
  if (!i) return;
  const s = i.querySelector(".fig-input-fill-label"), r = i.querySelector(".fig-input-fill-hex");
  i.querySelector(".fig-input-fill-opacity");
  const o = i.querySelectorAll("fig-tooltip");
  s?.remove(), r?.remove(), o.forEach((c) => c.remove());
  let a = "";
  switch (l(this, _e)) {
    case "solid":
      a = `
          <fig-input-text 
            type="text"
            class="fig-input-fill-hex"
            placeholder="000000"
            value="${l(this, de).color.slice(1).toUpperCase()}"
            ${t ? "disabled" : ""}>
          </fig-input-text>
          <fig-tooltip text="Opacity">
            <fig-input-number 
              class="fig-input-fill-opacity"
              placeholder="##" 
              min="0"
              max="100"
              value="${Math.round(l(this, de).alpha * 100)}"
              units="%"
              ${t ? "disabled" : ""}>
            </fig-input-number>
          </fig-tooltip>`;
      break;
    case "gradient": {
      a = `
          <label class="fig-input-fill-label">${l(this, ti).type.charAt(0).toUpperCase() + l(this, ti).type.slice(1)}</label>
          <fig-tooltip text="Opacity">
            <fig-input-number 
              class="fig-input-fill-opacity"
              placeholder="##" 
              min="0"
              max="100"
              value="100"
              units="%"
              ${t ? "disabled" : ""}>
            </fig-input-number>
          </fig-tooltip>`;
      break;
    }
    case "image":
      a = `
          <label class="fig-input-fill-label">Image</label>
          <fig-tooltip text="Opacity">
            <fig-input-number 
              class="fig-input-fill-opacity"
              placeholder="##" 
              min="0"
              max="100"
              value="${Math.round((l(this, yi).opacity ?? 1) * 100)}"
              units="%"
              ${t ? "disabled" : ""}>
            </fig-input-number>
          </fig-tooltip>`;
      break;
    case "video":
      a = `
          <label class="fig-input-fill-label">Video</label>
          <fig-tooltip text="Opacity">
            <fig-input-number 
              class="fig-input-fill-opacity"
              placeholder="##" 
              min="0"
              max="100"
              value="${Math.round((l(this, Wi).opacity ?? 1) * 100)}"
              units="%"
              ${t ? "disabled" : ""}>
            </fig-input-number>
          </fig-tooltip>`;
      break;
    case "webcam":
      a = `
          <label class="fig-input-fill-label">Webcam</label>
          <fig-tooltip text="Opacity">
            <fig-input-number 
              class="fig-input-fill-opacity"
              placeholder="##" 
              min="0"
              max="100"
              value="${Math.round((l(this, Gi).opacity ?? 1) * 100)}"
              units="%"
              ${t ? "disabled" : ""}>
            </fig-input-number>
          </fig-tooltip>`;
      break;
  }
  i.insertAdjacentHTML("beforeend", a), g(this, Ae, this.querySelector(".fig-input-fill-opacity")), g(this, ai, this.querySelector(".fig-input-fill-hex"));
  const h = this.querySelector(".fig-input-fill-label");
  u(this, wt, ip).call(this), h && l(this, be) && h.addEventListener("click", () => {
    const c = l(this, be).querySelector("fig-chit");
    c && c.click();
  }), l(this, ai) && (l(this, ai).addEventListener("input", (c) => {
    c.stopPropagation();
    const d = "#" + c.target.value.replace("#", "");
    l(this, de).color = d, u(this, wt, ka).call(this), u(this, wt, Aa).call(this);
  }), l(this, ai).addEventListener("change", (c) => {
    c.stopPropagation(), u(this, wt, $a).call(this);
  })), l(this, Ae) && (l(this, Ae).addEventListener("input", (c) => {
    c.stopPropagation();
    const d = parseFloat(c.target.value), p = (isNaN(d) ? 100 : d) / 100;
    switch (l(this, _e)) {
      case "solid":
        l(this, de).alpha = p;
        break;
      case "gradient":
        break;
      case "image":
        l(this, yi).opacity = p;
        break;
      case "video":
        l(this, Wi).opacity = p;
        break;
      case "webcam":
        l(this, Gi).opacity = p;
        break;
    }
    u(this, wt, ka).call(this), u(this, wt, Fb).call(this, p), u(this, wt, Aa).call(this);
  }), l(this, Ae).addEventListener("change", (c) => {
    c.stopPropagation(), u(this, wt, $a).call(this);
  }));
}, ka = function() {
  l(this, be) && l(this, be).setAttribute("value", JSON.stringify(this.value));
}, Fb = function(t) {
  if (l(this, be)) {
    const i = l(this, be).querySelector("fig-chit");
    i && i.setAttribute("alpha", t);
  }
}, Aa = function() {
  this.dispatchEvent(
    new CustomEvent("input", {
      bubbles: !0,
      detail: this.value
    })
  );
}, $a = function() {
  this.dispatchEvent(
    new CustomEvent("change", {
      bubbles: !0,
      detail: this.value
    })
  );
};
customElements.define("fig-input-fill", uQ);
var ee, Zs, $n, Cn, Qh, at, Fc, sp, qc, DS, qb, Nc, Bc, Nb, ZS, XS, zS, _S, FS, qS, Bb, NS, np;
class dQ extends HTMLElement {
  constructor() {
    super(...arguments);
    O(this, at);
    O(this, ee, []);
    O(this, Zs, []);
    O(this, $n, []);
    O(this, Cn, null);
    O(this, Qh, u(this, at, DS).bind(this));
  }
  static get observedAttributes() {
    return ["value", "disabled", "min", "max", "open", "fixed"];
  }
  get open() {
    return this.hasAttribute("open") && this.getAttribute("open") !== "false";
  }
  set open(t) {
    const i = this.open;
    t ? this.setAttribute("open", "") : this.removeAttribute("open"), i !== !!t && this.dispatchEvent(
      new CustomEvent("openchange", {
        detail: { open: !!t },
        bubbles: !0
      })
    );
  }
  connectedCallback() {
    this.hasAttribute("tabindex") || this.setAttribute("tabindex", "0"), this.removeEventListener("keydown", l(this, Qh)), this.addEventListener("keydown", l(this, Qh)), l(this, Cn) && cancelAnimationFrame(l(this, Cn)), g(this, Cn, requestAnimationFrame(() => {
      g(this, Cn, null), this.isConnected && (u(this, at, qb).call(this), u(this, at, Nc).call(this));
    }));
  }
  disconnectedCallback() {
    l(this, Cn) && (cancelAnimationFrame(l(this, Cn)), g(this, Cn, null)), this.removeEventListener("keydown", l(this, Qh)), g(this, Zs, []), g(this, $n, []);
  }
  attributeChangedCallback(t, i, s) {
    if (i !== s)
      switch (t) {
        case "value":
          u(this, at, qb).call(this), u(this, at, FS).call(this);
          break;
        case "disabled":
          u(this, at, qS).call(this);
          break;
        case "min":
        case "max":
        case "fixed":
          u(this, at, Nc).call(this);
          break;
      }
  }
  get value() {
    return l(this, ee).map((t) => ({ ...t }));
  }
  set value(t) {
    typeof t == "string" ? this.setAttribute("value", t) : this.setAttribute("value", JSON.stringify(t));
  }
}
ee = new WeakMap(), Zs = new WeakMap(), $n = new WeakMap(), Cn = new WeakMap(), Qh = new WeakMap(), at = new WeakSet(), Fc = function() {
  return this.hasAttribute("fixed") && this.getAttribute("fixed") !== "false";
}, sp = function() {
  const t = parseInt(this.getAttribute("min"));
  return isNaN(t) ? 2 : t;
}, qc = function() {
  const t = parseInt(this.getAttribute("max"));
  return isNaN(t) ? 8 : t;
}, DS = function(t) {
  t.key !== "Enter" && t.key !== " " || t.target !== this && !t.target?.closest?.(".palette-colors-inline") || this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false" || (t.preventDefault(), t.stopPropagation(), this.open = !0, this.querySelector(".palette-colors-inline")?.setAttribute("aria-expanded", "true"));
}, qb = function() {
  const t = this.getAttribute("value");
  if (!t) {
    g(this, ee, []);
    return;
  }
  const i = t.trim();
  try {
    const s = JSON.parse(i);
    if (Array.isArray(s)) {
      g(this, ee, s.map((r) => typeof r == "string" ? {
        color: r.slice(0, 7),
        alpha: r.length > 7 ? parseInt(r.slice(7, 9), 16) / 255 : 1
      } : r && typeof r == "object" ? {
        color: r.color || "#D9D9D9",
        alpha: r.alpha !== void 0 ? r.alpha : r.opacity !== void 0 ? r.opacity / 100 : 1
      } : { color: "#D9D9D9", alpha: 1 }));
      return;
    }
  } catch {
  }
  if (i.includes(",")) {
    g(this, ee, i.split(",").map((s) => {
      const r = s.trim();
      return {
        color: r.slice(0, 7),
        alpha: r.length > 7 ? parseInt(r.slice(7, 9), 16) / 255 : 1
      };
    }));
    return;
  }
  if (i.startsWith("#")) {
    g(this, ee, [
      {
        color: i.slice(0, 7),
        alpha: i.length > 7 ? parseInt(i.slice(7, 9), 16) / 255 : 1
      }
    ]);
    return;
  }
  g(this, ee, []);
}, Nc = function() {
  const t = this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false";
  this.innerHTML = "", g(this, Zs, []), g(this, $n, []);
  const i = document.createElement("div");
  i.className = "palette-colors-inline", i.setAttribute("role", "button"), i.setAttribute("aria-expanded", String(this.open)), i.setAttribute("aria-label", "Edit palette colors");
  const s = () => {
    this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false" || (this.open = !0, i.setAttribute("aria-expanded", "true"));
  };
  i.addEventListener("click", s), i.addEventListener("keydown", (a) => {
    a.key !== "Enter" && a.key !== " " || (a.preventDefault(), a.stopPropagation(), s());
  });
  const r = document.createElement("div");
  r.className = "palette-colors", l(this, ee).forEach((a, h) => {
    r.appendChild(
      u(this, at, Bc).call(this, a, h, t, { inline: !0 })
    );
  }), i.appendChild(r), this.appendChild(i), l(this, at, Fc) || u(this, at, XS).call(this, t, this);
  const o = document.createElement("div");
  o.className = "palette-colors-expanded", l(this, ee).forEach((a, h) => {
    o.appendChild(u(this, at, Bc).call(this, a, h, t)), l(this, at, Fc) || o.appendChild(u(this, at, Nb).call(this, h, t));
  }), this.appendChild(o);
}, Bc = function(t, i, s, { inline: r = !1 } = {}) {
  const o = t.alpha < 1 ? t.color + Math.round(t.alpha * 255).toString(16).padStart(2, "0") : t.color, a = document.createElement("fig-input-color");
  a.setAttribute("value", o), r ? (a.setAttribute("text", "false"), a.setAttribute("alpha", "true"), a.setAttribute("swatch-disabled", "")) : (a.setAttribute("text", "true"), a.setAttribute("alpha", "true"), a.setAttribute("full", "")), s && a.setAttribute("disabled", "");
  const h = r ? l(this, $n) : l(this, Zs), c = (d) => {
    d.stopPropagation();
    const f = d.currentTarget;
    l(this, ee)[i] = {
      color: f.hexOpaque || l(this, ee)[i].color,
      alpha: f.rgba ? f.rgba.a : l(this, ee)[i].alpha
    };
    const p = h[i];
    if (p) {
      const m = l(this, ee)[i], b = m.alpha < 1 ? m.color + Math.round(m.alpha * 255).toString(16).padStart(2, "0") : m.color;
      p.setAttribute("value", b);
    }
  };
  return a.addEventListener("input", (d) => {
    c(d), u(this, at, NS).call(this);
  }), a.addEventListener("change", (d) => {
    c(d), u(this, at, np).call(this);
  }), r ? l(this, Zs).push(a) : l(this, $n).push(a), a;
}, Nb = function(t, i) {
  const s = document.createElement("fig-button");
  s.setAttribute("variant", "ghost"), s.setAttribute("icon", "true"), s.setAttribute("aria-label", "Remove color"), s.className = "palette-remove-btn", (i || l(this, ee).length <= l(this, at, sp)) && s.setAttribute("disabled", ""), s.appendChild(nn("minus")), s.addEventListener("click", () => {
    this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false" || u(this, at, ZS).call(this, t);
  });
  const r = document.createElement("fig-tooltip");
  return r.setAttribute("text", "Remove color"), r.appendChild(s), r;
}, ZS = function(t) {
  l(this, at, Fc) || t < 0 || t >= l(this, ee).length || l(this, ee).length <= l(this, at, sp) || (l(this, ee).splice(t, 1), g(this, Zs, []), g(this, $n, []), u(this, at, Nc).call(this), u(this, at, np).call(this));
}, XS = function(t, i = this) {
  const s = l(this, ee).length >= l(this, at, qc), r = document.createElement("fig-button");
  r.setAttribute("variant", "ghost"), r.setAttribute("icon", "true"), r.setAttribute("aria-label", "Add color"), r.className = "palette-add-btn", (t || s) && r.setAttribute("disabled", ""), r.appendChild(nn("add")), r.addEventListener("click", () => {
    this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false" || l(this, ee).length >= l(this, at, qc) || (this.open = !0, u(this, at, zS).call(this, { color: "#D9D9D9", alpha: 1 }));
  });
  const o = document.createElement("fig-tooltip");
  o.setAttribute("text", "Add color"), o.appendChild(r), i.appendChild(o);
}, zS = function(t) {
  if (l(this, at, Fc)) return;
  l(this, ee).push(t);
  const i = this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false", s = l(this, ee).length - 1, r = u(this, at, Bc).call(this, t, s, i, {
    inline: !0
  }), o = this.querySelector(".palette-colors");
  o && o.appendChild(r);
  const a = u(this, at, Bc).call(this, t, s, i), h = this.querySelector(".palette-colors-expanded");
  if (h && (h.appendChild(a), h.appendChild(u(this, at, Nb).call(this, s, i))), l(this, ee).length >= l(this, at, qc)) {
    const c = this.querySelector(".palette-add-btn");
    c && c.setAttribute("disabled", "");
  }
  u(this, at, Bb).call(this, i), u(this, at, np).call(this);
}, _S = function(t) {
  const i = l(this, ee)[t];
  if (!i) return;
  const s = i.alpha < 1 ? i.color + Math.round(i.alpha * 255).toString(16).padStart(2, "0") : i.color, r = l(this, Zs)[t];
  r && r.setAttribute("value", s);
  const o = l(this, $n)[t];
  o && o.setAttribute("value", s);
}, FS = function() {
  if (l(this, Zs).length !== l(this, ee).length) {
    u(this, at, Nc).call(this);
    return;
  }
  l(this, ee).forEach((t, i) => {
    u(this, at, _S).call(this, i);
  });
}, qS = function() {
  const t = this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false";
  [...l(this, Zs), ...l(this, $n)].forEach((s) => {
    t ? s.setAttribute("disabled", "") : s.removeAttribute("disabled");
  });
  const i = this.querySelector(".palette-add-btn");
  i && (t || l(this, ee).length >= l(this, at, qc) ? i.setAttribute("disabled", "") : i.removeAttribute("disabled")), u(this, at, Bb).call(this, t);
}, Bb = function(t = this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false") {
  const i = t || l(this, ee).length <= l(this, at, sp);
  this.querySelectorAll(".palette-remove-btn").forEach((s) => {
    i ? s.setAttribute("disabled", "") : s.removeAttribute("disabled");
  });
}, NS = function() {
  this.dispatchEvent(
    new CustomEvent("input", {
      bubbles: !0,
      detail: this.value
    })
  );
}, np = function() {
  this.dispatchEvent(
    new CustomEvent("change", {
      bubbles: !0,
      detail: this.value
    })
  );
};
customElements.define("fig-input-palette", dQ);
var Pn, At, hr, Th, Xs, cr, dt, L, rp, jc, Vc, BS, op, Ca, _l, Eh, Vb, lp, Yc, Yb, xi, Lh, Wb, jS, ap, VS, Gb, Wc, fd, pd, gd, Ub, md, bd, Hb, YS, Pa, hp, WS, GS, Vi, US, pn, Xr, HS;
const Na = class Na extends HTMLElement {
  constructor() {
    super();
    O(this, L);
    O(this, Pn);
    O(this, At);
    O(this, hr, !1);
    O(this, Th, null);
    O(this, Xs, null);
    O(this, cr, null);
    O(this, dt, {
      type: "linear",
      angle: 90,
      interpolationSpace: "srgb",
      hueInterpolation: "shorter",
      stops: [
        { position: 0, color: "#D9D9D9", opacity: 100 },
        { position: 100, color: "#737373", opacity: 100 }
      ]
    });
    O(this, _l, (t) => {
      const i = document.activeElement, s = i && (i.tagName === "INPUT" || i.tagName === "TEXTAREA" || i.isContentEditable);
      if (!l(this, At)) return;
      if (t.key === "Tab" && !s) {
        const a = l(this, At).querySelector(
          "fig-handle[selected]:not(.fig-input-gradient-ghost)"
        );
        if (!a) return;
        t.preventDefault();
        const h = [
          ...l(this, At).querySelectorAll(
            "fig-handle:not(.fig-input-gradient-ghost)"
          )
        ], c = h.indexOf(a), d = t.shiftKey ? (c - 1 + h.length) % h.length : (c + 1) % h.length;
        a.deselect(), h[d].select();
        return;
      }
      if ((t.key === "ArrowLeft" || t.key === "ArrowRight") && !s) {
        const a = l(this, At).querySelector(
          "fig-handle[selected]:not(.fig-input-gradient-ghost)"
        );
        if (!a) return;
        const h = parseInt(a.dataset.stopIndex, 10);
        if (isNaN(h) || !l(this, dt).stops[h]) return;
        t.preventDefault();
        const c = (t.key === "ArrowRight" ? 1 : -1) * (t.shiftKey ? Na.SHIFT_SNAP : 1), d = l(this, dt).stops[h];
        d.position = Math.max(0, Math.min(100, d.position + c)), a.setAttribute("value", `${d.position}% 50%`);
        const f = a.closest("fig-tooltip");
        f && (f.text = `${Math.round(d.position)}%`, f.setAttribute("show", "true"), f.showPopup(), a.hideColorTip(), clearTimeout(l(this, Th)), g(this, Th, setTimeout(() => {
          f.removeAttribute("show"), a.showColorTip();
        }, 600))), u(this, L, Vi).call(this), u(this, L, pn).call(this), u(this, L, Xr).call(this);
        return;
      }
      if (t.key !== "Delete" && t.key !== "Backspace" || s || l(this, dt).stops.length <= 2) return;
      const r = l(this, At).querySelector(
        "fig-handle[selected]:not(.fig-input-gradient-ghost)"
      );
      if (!r) return;
      const o = parseInt(r.dataset.stopIndex, 10);
      isNaN(o) || !l(this, dt).stops[o] || (t.preventDefault(), r.removeAttribute("selected"), l(this, dt).stops.splice(o, 1), u(this, L, Pa).call(this), u(this, L, Vi).call(this), u(this, L, pn).call(this), u(this, L, Xr).call(this));
    });
    O(this, Eh, (t) => {
      if (l(this, L, rp) !== "picker" || t.key !== "Enter" && t.key !== " " || t.altKey || t.ctrlKey || t.metaKey || this.hasAttribute("disabled")) return;
      const i = this.querySelector("fig-fill-picker");
      !i || typeof i.open != "function" || (t.preventDefault(), i.open());
    });
    O(this, xi, null);
    O(this, Lh, !1);
    O(this, fd, () => {
      l(this, hr) || u(this, L, Gb).call(this);
    });
    O(this, pd, () => {
      u(this, L, Wc).call(this);
    });
    O(this, gd, (t) => {
      if (l(this, hr)) {
        u(this, L, Wc).call(this);
        return;
      }
      if (!l(this, xi) || !l(this, At)) return;
      if (t.target.closest("fig-handle:not(.fig-input-gradient-ghost)")) {
        u(this, L, Wc).call(this);
        return;
      }
      const i = l(this, At).getBoundingClientRect(), s = Math.max(
        0,
        Math.min(1, (t.clientX - i.left) / i.width)
      );
      l(this, xi).style.left = `${s * 100}%`;
      const r = u(this, L, ap).call(this, s);
      l(this, xi).setAttribute("color", r), u(this, L, Gb).call(this);
    });
    O(this, md, (t) => {
      l(this, At) && t.target.closest("fig-handle:not(.fig-input-gradient-ghost)") && (u(this, L, Ub).call(this), l(this, At).querySelectorAll("fig-handle[selected]").forEach((i) => {
        i.removeAttribute("selected");
      }));
    });
    O(this, bd, (t) => {
      if (!l(this, At) || l(this, hr)) return;
      if (l(this, Lh)) {
        g(this, Lh, !1);
        return;
      }
      if (t.target.closest("fig-handle:not(.fig-input-gradient-ghost)")) {
        if (t.shiftKey) {
          const h = t.target.closest("fig-handle"), c = parseInt(h?.dataset.stopIndex, 10);
          u(this, L, Ub).call(this), isNaN(c) || l(this, At).querySelectorAll("fig-handle:not(.fig-input-gradient-ghost)").forEach((d) => {
            parseInt(d.dataset.stopIndex, 10) === c ? d.select() : d.deselect();
          }), t.stopPropagation();
        }
        return;
      }
      const i = l(this, At).getBoundingClientRect(), s = Math.max(
        0,
        Math.min(1, (t.clientX - i.left) / i.width)
      ), r = Math.round(s * 100), o = u(this, L, ap).call(this, s);
      l(this, dt).stops.push({ position: r, color: o, opacity: 100 }), l(this, dt).stops.sort((h, c) => h.position - c.position);
      const a = l(this, dt).stops.findIndex(
        (h) => h.position === r && h.color === o
      );
      u(this, L, Pa).call(this), u(this, L, Vi).call(this), u(this, L, pn).call(this), u(this, L, Xr).call(this), requestAnimationFrame(() => {
        const c = l(this, At).querySelectorAll(
          "fig-handle:not(.fig-input-gradient-ghost)"
        )[a];
        c && c.click();
      });
    });
  }
  static get observedAttributes() {
    return ["value", "disabled", "edit", "mode"];
  }
  connectedCallback() {
    u(this, L, Vb).call(this), u(this, L, Wb).call(this), this.removeEventListener("keydown", l(this, Eh)), this.addEventListener("keydown", l(this, Eh)), l(this, L, jc) && document.addEventListener("keydown", l(this, _l));
  }
  disconnectedCallback() {
    document.removeEventListener("keydown", l(this, _l)), this.removeEventListener("keydown", l(this, Eh)), l(this, Xs) && (l(this, Xs).disconnect(), g(this, Xs, null)), l(this, cr) !== null && (cancelAnimationFrame(l(this, cr)), g(this, cr, null)), clearTimeout(l(this, Th)), this.removeEventListener("pointerenter", l(this, fd)), this.removeEventListener("pointermove", l(this, gd)), this.removeEventListener("pointerleave", l(this, pd)), this.removeEventListener("click", l(this, bd)), this.removeEventListener("dblclick", l(this, md));
  }
  refreshLayout() {
    u(this, L, Hb).call(this);
  }
  get value() {
    return {
      type: "gradient",
      gradient: QS(u(this, L, Ca).call(this, l(this, dt)))
    };
  }
  set value(t) {
    typeof t == "string" ? this.setAttribute("value", t) : this.setAttribute("value", JSON.stringify(t));
  }
  focus(t) {
    if (!this.hasAttribute("disabled")) {
      if (l(this, L, jc)) {
        const i = u(this, L, BS).call(this);
        if (i) {
          i.focus(t);
          return;
        }
      }
      HTMLElement.prototype.focus.call(this, t);
    }
  }
  attributeChangedCallback(t, i, s) {
    if (i !== s)
      switch (t) {
        case "value":
          u(this, L, Vb).call(this), u(this, L, Vi).call(this), u(this, L, Pa).call(this);
          break;
        case "disabled":
          u(this, L, HS).call(this);
          break;
        case "edit":
          u(this, L, Wb).call(this), l(this, L, jc) ? document.addEventListener("keydown", l(this, _l)) : document.removeEventListener("keydown", l(this, _l));
          break;
        case "mode":
          u(this, L, hp).call(this);
          break;
      }
  }
};
Pn = new WeakMap(), At = new WeakMap(), hr = new WeakMap(), Th = new WeakMap(), Xs = new WeakMap(), cr = new WeakMap(), dt = new WeakMap(), L = new WeakSet(), rp = function() {
  const t = this.getAttribute("edit");
  return t === "false" ? "false" : t === "picker" ? "picker" : "true";
}, jc = function() {
  return l(this, L, rp) === "true";
}, Vc = function() {
  return this.getAttribute("mode") === "tip" ? "tip" : "handle";
}, BS = function() {
  return l(this, At) ? l(this, At).querySelector(
    "fig-handle:not(.fig-input-gradient-ghost):not([disabled])"
  ) : null;
}, op = function() {
  if (this.hasAttribute("disabled")) {
    this.setAttribute("tabindex", "-1");
    return;
  }
  this.setAttribute("tabindex", l(this, L, jc) ? "-1" : "0");
}, Ca = function(t) {
  return {
    ...Zu(t),
    type: "linear",
    angle: 90
  };
}, _l = new WeakMap(), Eh = new WeakMap(), Vb = function() {
  const t = this.getAttribute("value");
  if (t)
    try {
      const i = JSON.parse(t);
      if (i?.type === "gradient" && i.gradient) {
        g(this, dt, u(this, L, Ca).call(this, {
          ...l(this, dt),
          ...i.gradient
        }));
        return;
      }
      i?.gradient && g(this, dt, u(this, L, Ca).call(this, {
        ...l(this, dt),
        ...i.gradient
      }));
    } catch {
    }
}, lp = function() {
  const t = u(this, L, Ca).call(this, l(this, dt)), s = [...t.stops].sort(
    (a, h) => a.position - h.position
  ).map((a) => {
    const h = (a.opacity ?? 100) / 100;
    if (h >= 1) return `${a.color} ${a.position}%`;
    const { r: c, g: d, b: f } = rc(a.color);
    return `rgba(${c}, ${d}, ${f}, ${h}) ${a.position}%`;
  }).join(", "), r = TS(t), o = r ? ` ${r}` : "";
  return `linear-gradient(${t.angle}deg${o}, ${s})`;
}, Yc = function(t) {
  const i = (t.opacity ?? 100) / 100;
  if (i >= 1) return t.color;
  const { r: s, g: r, b: o } = rc(t.color);
  return `rgba(${s}, ${r}, ${o}, ${i})`;
}, Yb = function() {
  const t = this.hasAttribute("disabled"), i = l(this, L, Vc) === "tip" ? ' tip="color"' : "";
  return l(this, dt).stops.map(
    (s, r) => `<fig-tooltip action="manual" text="${Math.round(s.position)}%"><fig-handle drag drag-axes="x" drag-surface=".fig-input-gradient-track" type="color"${i} color="${u(this, L, Yc).call(this, s)}" value="${s.position}% 50%" hit-area="4" data-stop-index="${r}"${t ? " disabled" : ""}></fig-handle></fig-tooltip>`
  ).join("");
}, xi = new WeakMap(), Lh = new WeakMap(), Wb = function() {
  const t = this.hasAttribute("disabled"), i = l(this, L, rp);
  if (i === "picker" && Ba()) {
    const s = this.getAttribute("experimental"), r = s ? ` experimental="${s}"` : "", o = JSON.stringify(this.value);
    this.innerHTML = `
        <fig-fill-picker mode="gradient"${r} value='${o}'${t ? " disabled" : ""}>
          <fig-chit background="${u(this, L, lp).call(this)}"${t ? " disabled" : ""}></fig-chit>
        </fig-fill-picker>`, g(this, Pn, this.querySelector("fig-chit")), g(this, At, null), u(this, L, jS).call(this), u(this, L, op).call(this);
    return;
  }
  this.innerHTML = `
      <fig-chit background="${u(this, L, lp).call(this)}"${t ? " disabled" : ""}></fig-chit>
      ${i === "true" || i === "picker" ? `<div class="fig-input-gradient-track">${u(this, L, Yb).call(this)}</div>` : ""}`, g(this, Pn, this.querySelector("fig-chit")), g(this, At, this.querySelector(".fig-input-gradient-track")), (i === "true" || i === "picker") && (u(this, L, VS).call(this), u(this, L, US).call(this)), u(this, L, op).call(this);
}, jS = function() {
  const t = this.querySelector("fig-fill-picker");
  if (!t) return;
  t.anchorElement = this;
  const i = (s) => {
    s.stopPropagation();
    const r = s.detail;
    r?.gradient && (g(this, dt, u(this, L, Ca).call(this, {
      ...l(this, dt),
      ...r.gradient
    })), u(this, L, Vi).call(this));
  };
  t.addEventListener("input", (s) => {
    i(s), u(this, L, pn).call(this);
  }), t.addEventListener("change", (s) => {
    i(s), u(this, L, Xr).call(this);
  });
}, ap = function(t) {
  return cQ(
    l(this, dt).stops,
    t,
    l(this, dt).interpolationSpace,
    l(this, dt).hueInterpolation
  );
}, VS = function() {
  if (!l(this, At) || this.hasAttribute("disabled")) return;
  const t = document.createElement("fig-handle");
  t.classList.add("fig-input-gradient-ghost"), t.setAttribute("type", "color"), l(this, L, Vc) === "tip" && t.setAttribute("tip", "add"), t.style.position = "absolute", t.style.top = "50%", t.style.transform = "translate(-50%, -50%)", t.style.pointerEvents = "none", t.style.opacity = "0", t.style.transition = "opacity 0.15s", l(this, At).appendChild(t), g(this, xi, t), this.addEventListener("pointerenter", l(this, fd)), this.addEventListener("pointermove", l(this, gd)), this.addEventListener("pointerleave", l(this, pd)), this.addEventListener("click", l(this, bd)), this.addEventListener("dblclick", l(this, md));
}, Gb = function() {
  l(this, xi) && (l(this, xi).style.opacity = "1");
}, Wc = function() {
  l(this, xi) && (l(this, xi).style.opacity = "0");
}, fd = new WeakMap(), pd = new WeakMap(), gd = new WeakMap(), Ub = function() {
  const t = l(this, dt).stops.length;
  if (!(t < 2)) {
    for (let i = 0; i < t; i++)
      l(this, dt).stops[i].position = Math.round(i / (t - 1) * 100);
    u(this, L, Pa).call(this), u(this, L, Vi).call(this), u(this, L, pn).call(this), u(this, L, Xr).call(this);
  }
}, md = new WeakMap(), bd = new WeakMap(), Hb = function() {
  if (g(this, cr, null), !this.isConnected || !l(this, At)) return;
  const t = l(this, dt).stops;
  l(this, At).querySelectorAll("fig-handle:not(.fig-input-gradient-ghost)").forEach((i, s) => {
    s >= t.length || (i.removeAttribute("value"), i.setAttribute("value", `${t[s].position}% 50%`));
  });
}, YS = function() {
  l(this, cr) === null && g(this, cr, requestAnimationFrame(() => u(this, L, Hb).call(this)));
}, Pa = function() {
  if (!l(this, At)) return;
  const t = l(this, At).querySelectorAll(
    "fig-handle:not(.fig-input-gradient-ghost)"
  ), i = l(this, dt).stops;
  if (t.length !== i.length) {
    const s = l(this, xi);
    l(this, At).innerHTML = u(this, L, Yb).call(this), s && l(this, At).appendChild(s), u(this, L, hp).call(this), u(this, L, WS).call(this), u(this, L, YS).call(this);
    return;
  }
  for (let s = 0; s < i.length; s++) {
    const r = t[s], o = i[s];
    r.dataset.stopIndex = s, r.setAttribute("value", `${o.position}% 50%`), r.setAttribute("color", u(this, L, Yc).call(this, o)), l(this, L, Vc) === "tip" ? r.setAttribute("tip", "color") : r.removeAttribute("tip");
    const a = r.closest("fig-tooltip");
    a && a.setAttribute("text", `${Math.round(o.position)}%`);
  }
  u(this, L, hp).call(this);
}, hp = function() {
  if (!l(this, At)) return;
  const t = l(this, L, Vc) === "tip";
  l(this, At).querySelectorAll("fig-handle:not(.fig-input-gradient-ghost)").forEach((i) => {
    t ? i.setAttribute("tip", "color") : i.removeAttribute("tip");
  }), l(this, xi) && (t ? l(this, xi).setAttribute("tip", "add") : l(this, xi).removeAttribute("tip"));
}, WS = function() {
  !l(this, Xs) || !l(this, At) || (l(this, Xs).disconnect(), l(this, At).querySelectorAll("fig-handle:not(.fig-input-gradient-ghost)").forEach((t) => {
    l(this, Xs).observe(t, {
      attributes: !0,
      attributeFilter: ["color"]
    });
  }));
}, GS = function() {
  if (!l(this, At)) return;
  const t = l(this, At).querySelectorAll(
    "fig-handle:not(.fig-input-gradient-ghost)"
  ), i = l(this, dt).stops, s = /* @__PURE__ */ new Set();
  t.forEach((r) => {
    const o = Math.round(parseFloat(r.getAttribute("value")) || 0), a = (r.getAttribute("color") || "").toUpperCase();
    let h = -1;
    for (let c = 0; c < i.length; c++)
      if (!s.has(c) && i[c].position === o && i[c].color.toUpperCase() === a) {
        h = c;
        break;
      }
    if (h === -1) {
      let c = 1 / 0;
      for (let d = 0; d < i.length; d++) {
        if (s.has(d)) continue;
        const f = Math.abs(i[d].position - o);
        f < c && (c = f, h = d);
      }
    }
    h !== -1 && (s.add(h), r.dataset.stopIndex = h);
  });
}, Vi = function() {
  l(this, Pn) && l(this, Pn).setAttribute("background", u(this, L, lp).call(this));
}, US = function() {
  l(this, At) && (l(this, At).addEventListener("pointerdown", (t) => {
    if (this.hasAttribute("disabled") || t.target.closest("fig-handle:not(.fig-input-gradient-ghost)") || t.button !== 0) return;
    t.preventDefault(), t.stopPropagation();
    const i = l(this, At).getBoundingClientRect(), s = Math.max(
      0,
      Math.min(1, (t.clientX - i.left) / i.width)
    ), r = Math.round(s * 100), o = u(this, L, ap).call(this, s);
    l(this, dt).stops.push({ position: r, color: o, opacity: 100 }), l(this, dt).stops.sort((d, f) => d.position - f.position);
    const a = l(this, dt).stops.findIndex(
      (d) => d.position === r && d.color === o
    );
    g(this, Lh, !0), u(this, L, Pa).call(this), u(this, L, Vi).call(this), u(this, L, pn).call(this), u(this, L, Wc).call(this);
    const c = l(this, At).querySelectorAll(
      "fig-handle:not(.fig-input-gradient-ghost)"
    )[a];
    c && (l(this, At).querySelectorAll("fig-handle:not(.fig-input-gradient-ghost)").forEach((d) => {
      d !== c && d.deselect();
    }), c.select(), c.dispatchEvent(
      new PointerEvent("pointerdown", {
        bubbles: !0,
        clientX: t.clientX,
        clientY: t.clientY,
        pointerId: t.pointerId,
        pointerType: t.pointerType,
        button: t.button,
        buttons: t.buttons
      })
    ));
  }), l(this, At).addEventListener("input", (t) => {
    const i = t.target.closest("fig-handle");
    if (!i) return;
    if (t.stopPropagation(), t.detail?.color) {
      const d = parseInt(i.dataset.stopIndex, 10);
      !isNaN(d) && l(this, dt).stops[d] && (l(this, dt).stops[d].color = t.detail.color, t.detail.opacity !== void 0 && (l(this, dt).stops[d].opacity = t.detail.opacity), i.setAttribute(
        "color",
        u(this, L, Yc).call(this, l(this, dt).stops[d])
      ), u(this, L, Vi).call(this), u(this, L, pn).call(this));
      return;
    }
    l(this, hr) || (i.style.zIndex = "5"), g(this, hr, !0);
    const s = parseInt(i.dataset.stopIndex, 10);
    if (isNaN(s) || !l(this, dt).stops[s]) return;
    const r = t.detail?.px ?? 0, o = Math.round(r * 100);
    let a = o;
    const h = l(this, At).getBoundingClientRect().width;
    if (t.detail?.shiftKey)
      a = Math.round(a / Na.SHIFT_SNAP) * Na.SHIFT_SNAP;
    else {
      const d = h > 0 ? 5 / h * 100 : 0;
      for (let f = 0; f < l(this, dt).stops.length; f++)
        if (f !== s && Math.abs(l(this, dt).stops[f].position - a) <= d) {
          a = l(this, dt).stops[f].position;
          break;
        }
    }
    l(this, dt).stops[s].position = a, a !== o && (i.style.left = `${a / 100 * h}px`);
    const c = i.closest("fig-tooltip");
    c && (c.text = `${Math.round(a)}%`, c.hasAttribute("show") || (c.setAttribute("show", "true"), i.hideColorTip())), u(this, L, Vi).call(this), u(this, L, pn).call(this);
  }), l(this, At).addEventListener("change", (t) => {
    const i = t.target.closest("fig-handle");
    if (!i) return;
    if (t.stopPropagation(), t.detail?.color) {
      const d = parseInt(i.dataset.stopIndex, 10);
      !isNaN(d) && l(this, dt).stops[d] && (l(this, dt).stops[d].color = t.detail.color, t.detail.opacity !== void 0 && (l(this, dt).stops[d].opacity = t.detail.opacity), i.setAttribute(
        "color",
        u(this, L, Yc).call(this, l(this, dt).stops[d])
      ), u(this, L, Vi).call(this), u(this, L, Xr).call(this));
      return;
    }
    i.style.zIndex = "";
    const s = i.closest("fig-tooltip");
    s && s.removeAttribute("show"), i.showColorTip();
    const r = parseInt(i.dataset.stopIndex, 10);
    if (isNaN(r) || !l(this, dt).stops[r]) return;
    const o = t.detail?.px ?? 0;
    let a = Math.round(o * 100);
    const h = l(this, At).getBoundingClientRect().width, c = h > 0 ? 5 / h * 100 : 0;
    for (let d = 0; d < l(this, dt).stops.length; d++)
      if (d !== r && Math.abs(l(this, dt).stops[d].position - a) <= c) {
        a = l(this, dt).stops[d].position;
        break;
      }
    l(this, dt).stops[r].position = a, i.style.left = `${a / 100 * h}px`, l(this, dt).stops.sort((d, f) => d.position - f.position), u(this, L, GS).call(this), u(this, L, Vi).call(this), u(this, L, Xr).call(this), requestAnimationFrame(() => {
      g(this, hr, !1);
    });
  }), g(this, Xs, new MutationObserver((t) => {
    for (const i of t) {
      if (i.attributeName !== "color") continue;
      const s = i.target;
      if (s.classList.contains("fig-input-gradient-ghost")) continue;
      const r = parseInt(s.dataset.stopIndex, 10);
      if (isNaN(r) || !l(this, dt).stops[r]) continue;
      const o = s.getAttribute("color");
      !o || !o.startsWith("#") || o !== l(this, dt).stops[r].color && (l(this, dt).stops[r].color = o, u(this, L, Vi).call(this), u(this, L, pn).call(this));
    }
  })), l(this, At).querySelectorAll("fig-handle:not(.fig-input-gradient-ghost)").forEach((t) => {
    l(this, Xs).observe(t, {
      attributes: !0,
      attributeFilter: ["color"]
    });
  }));
}, pn = function() {
  this.dispatchEvent(
    new CustomEvent("input", {
      bubbles: !0,
      detail: this.value
    })
  );
}, Xr = function() {
  this.dispatchEvent(
    new CustomEvent("change", {
      bubbles: !0,
      detail: this.value
    })
  );
}, HS = function() {
  const t = this.hasAttribute("disabled");
  if (u(this, L, op).call(this), l(this, Pn) && (t ? l(this, Pn).setAttribute("disabled", "") : l(this, Pn).removeAttribute("disabled")), l(this, At))
    for (const i of l(this, At).querySelectorAll("fig-handle"))
      t ? i.setAttribute("disabled", "") : i.removeAttribute("disabled");
}, zt(Na, "SHIFT_SNAP", 5);
let jb = Na;
customElements.define("fig-input-gradient", jb);
var hi, Fl, Ge, Kb, Gc, Jb, Uc;
class N0 extends HTMLElement {
  constructor() {
    super();
    O(this, Ge);
    O(this, hi, null);
    O(this, Fl);
    this.input = document.createElement("input"), this.name = this.getAttribute("name") || "checkbox", this.input.value = this.getAttribute("value") || "", this.input.setAttribute("id", Ss()), this.input.setAttribute("name", this.name), this.input.setAttribute("type", "checkbox"), g(this, Fl, this.handleInput.bind(this));
  }
  connectedCallback() {
    const t = this.querySelector(":scope > input");
    t ? this.input = t : this.input.parentNode || this.append(this.input), this.input.removeEventListener("change", l(this, Fl)), this.input.addEventListener("change", l(this, Fl)), u(this, Ge, Uc).call(this);
    const i = this.querySelector(":scope > label");
    i && (g(this, hi, i), l(this, hi).setAttribute("for", this.input.id)), this.hasAttribute("label") && (u(this, Ge, Kb).call(this), l(this, hi).innerText = this.getAttribute("label")), this.render();
  }
  static get observedAttributes() {
    return ["disabled", "label", "checked", "name", "value", "indeterminate"];
  }
  render() {
  }
  focus() {
    this.input.focus();
  }
  get value() {
    return this.input.value;
  }
  set value(t) {
    this.input.value = t, this.setAttribute("value", t);
  }
  get checked() {
    return this.input.checked;
  }
  set checked(t) {
    this.input.checked = t, t ? this.setAttribute("checked", "") : this.removeAttribute("checked");
  }
  disconnectedCallback() {
    this.input.removeEventListener("change", l(this, Fl)), this.input.remove();
  }
  attributeChangedCallback(t, i, s) {
    switch (t) {
      case "label":
        s ? (u(this, Ge, Kb).call(this), l(this, hi).innerText = s) : l(this, hi) && (l(this, hi).remove(), g(this, hi, null));
        break;
      case "checked":
        u(this, Ge, Gc).call(this, "checked") && this.hasAttribute("indeterminate") && this.removeAttribute("indeterminate"), u(this, Ge, Uc).call(this);
        break;
      case "indeterminate":
        u(this, Ge, Uc).call(this);
        break;
      case "disabled":
        u(this, Ge, Uc).call(this);
        break;
      case "name":
        this.input.setAttribute("name", s || this.name);
        break;
      case "value":
        this.input.value = s || "";
        break;
      default:
        this.input[t] = s, this.input.setAttribute(t, s);
        break;
    }
  }
  handleInput(t) {
    t.stopPropagation(), this.input.indeterminate = !1, this.input.removeAttribute("indeterminate"), this.hasAttribute("indeterminate") && this.removeAttribute("indeterminate"), u(this, Ge, Jb).call(this), this.input.checked ? this.setAttribute("checked", "") : this.removeAttribute("checked"), this.dispatchEvent(
      new CustomEvent("input", {
        bubbles: !0,
        composed: !0,
        detail: { checked: this.input.checked, value: this.input.value }
      })
    ), this.dispatchEvent(
      new CustomEvent("change", {
        bubbles: !0,
        composed: !0,
        detail: { checked: this.input.checked, value: this.input.value }
      })
    );
  }
}
hi = new WeakMap(), Fl = new WeakMap(), Ge = new WeakSet(), Kb = function() {
  l(this, hi) || (g(this, hi, document.createElement("label")), l(this, hi).setAttribute("for", this.input.id)), l(this, hi) && !l(this, hi).parentNode && this.input.parentNode && this.input.after(l(this, hi));
}, Gc = function(t) {
  return this.hasAttribute(t) && this.getAttribute(t) !== "false";
}, Jb = function() {
  this.input.indeterminate ? this.input.setAttribute("aria-checked", "mixed") : this.input.setAttribute("aria-checked", this.input.checked ? "true" : "false");
}, Uc = function() {
  const t = u(this, Ge, Gc).call(this, "checked"), i = u(this, Ge, Gc).call(this, "indeterminate") && !t, s = u(this, Ge, Gc).call(this, "disabled");
  this.input.checked = t, this.input.indeterminate = i, this.input.disabled = s, this.input.value = this.getAttribute("value") || "", this.input.setAttribute("name", this.getAttribute("name") || this.name), i ? this.input.setAttribute("indeterminate", "true") : this.input.removeAttribute("indeterminate"), u(this, Ge, Jb).call(this);
};
customElements.define("fig-checkbox", N0);
class fQ extends N0 {
  constructor() {
    super(), this.input.setAttribute("type", "radio"), this.input.setAttribute("name", this.getAttribute("name") || "radio");
  }
}
customElements.define("fig-radio", fQ);
class pQ extends N0 {
  render() {
    this.input.setAttribute("class", "switch"), this.input.setAttribute("role", "switch");
  }
}
customElements.define("fig-switch", pQ);
var uo, fe, Be, Qn, Li, Tn, zg, Od, vd, yd, Tt, JS, tk, ek, tO, eO, ik, sk, nk, iO, sO, nO, rk, rO, Hc, oO;
class KS extends HTMLElement {
  constructor() {
    super(...arguments);
    O(this, Tt);
    O(this, uo, !1);
    O(this, fe, null);
    O(this, Be, null);
    O(this, Qn, null);
    O(this, Li, null);
    O(this, Tn, !1);
    O(this, zg, [
      "aria-label",
      "aria-labelledby",
      "aria-describedby",
      "aria-invalid",
      "aria-required"
    ]);
    O(this, Od, u(this, Tt, ik).bind(this));
    O(this, vd, u(this, Tt, sk).bind(this));
    O(this, yd, u(this, Tt, nk).bind(this));
  }
  get value() {
    return this.getAttribute("value") || "";
  }
  set value(t) {
    this.setAttribute("value", t ?? "");
  }
  connectedCallback() {
    g(this, Li, Array.from(this.children).find(
      (t) => t.tagName === "FIG-DROPDOWN"
    ) || null), g(this, uo, l(this, Li) !== null), l(this, Li) && l(this, Li).remove(), u(this, Tt, JS).call(this) ? (u(this, Tt, tk).call(this), u(this, Tt, tO).call(this)) : (u(this, Tt, ek).call(this), u(this, Tt, tO).call(this)), this.hasAttribute("disabled") && u(this, Tt, oO).call(this, !0);
  }
  disconnectedCallback() {
    u(this, Tt, eO).call(this);
  }
  focus() {
    l(this, fe)?.focus();
  }
  attributeChangedCallback(t, i, s) {
    if (i !== s)
      switch (t) {
        case "options":
          if (l(this, Be) && !l(this, uo)) {
            const r = u(this, Tt, nO).call(this);
            l(this, Be).innerHTML = r.map((o) => `<option>${o}</option>`).join("");
          }
          break;
        case "placeholder":
          l(this, fe) && l(this, fe).setAttribute("placeholder", s || ""), u(this, Tt, Hc).call(this);
          break;
        case "value":
          !l(this, Tn) && l(this, fe) && l(this, fe).setAttribute("value", s || "");
          break;
        case "disabled":
          u(this, Tt, oO).call(this, s !== null && s !== "false");
          break;
        case "experimental":
          l(this, Be) && (s ? l(this, Be).setAttribute("experimental", s) : l(this, uo) || l(this, Be).removeAttribute("experimental"));
          break;
        case "aria-label":
        case "aria-labelledby":
        case "aria-describedby":
        case "aria-invalid":
        case "aria-required":
          u(this, Tt, Hc).call(this);
          break;
      }
  }
}
uo = new WeakMap(), fe = new WeakMap(), Be = new WeakMap(), Qn = new WeakMap(), Li = new WeakMap(), Tn = new WeakMap(), zg = new WeakMap(), Od = new WeakMap(), vd = new WeakMap(), yd = new WeakMap(), Tt = new WeakSet(), JS = function() {
  return !!this.querySelector(":scope > .input-combo");
}, tk = function() {
  g(this, fe, this.querySelector("fig-input-text")), g(this, Qn, this.querySelector("fig-button")), g(this, Be, this.querySelector("fig-dropdown")), l(this, fe) && (l(this, fe).setAttribute("value", this.value), l(this, fe).setAttribute(
    "placeholder",
    this.getAttribute("placeholder") || ""
  )), u(this, Tt, Hc).call(this);
}, ek = function() {
  const t = u(this, Tt, nO).call(this), i = this.getAttribute("placeholder") || "", s = this.value, r = this.getAttribute("experimental"), o = r ? ` experimental="${r}"` : "", a = u(this, Tt, rO).call(this), h = l(this, uo) ? "" : `<fig-dropdown type="dropdown" label="${a}"${o}>${t.map((c) => `<option>${c.trim()}</option>`).join("")}</fig-dropdown>`;
  this.innerHTML = `<div class="input-combo">
  <fig-input-text placeholder="${i}" value="${s}"></fig-input-text>
  <fig-button type="select" variant="input" icon>
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5.87868 7.12132L8 9.24264L10.1213 7.12132" stroke="currentColor" stroke-opacity="0.9" stroke-linecap="round"/>
    </svg>
    ${h}
  </fig-button>
</div>`, g(this, fe, this.querySelector("fig-input-text")), g(this, Qn, this.querySelector("fig-button")), l(this, uo) && l(this, Li) && l(this, Qn) && (l(this, Li).hasAttribute("type") || l(this, Li).setAttribute("type", "dropdown"), l(this, Li).hasAttribute("label") || l(this, Li).setAttribute("label", a), r && l(this, Li).setAttribute("experimental", r), l(this, Qn).append(l(this, Li))), g(this, Be, this.querySelector("fig-dropdown")), u(this, Tt, Hc).call(this);
}, tO = function() {
  u(this, Tt, eO).call(this), l(this, Be)?.addEventListener("input", l(this, Od)), l(this, fe)?.addEventListener("input", l(this, vd)), l(this, fe)?.addEventListener("change", l(this, yd));
}, eO = function() {
  l(this, Be)?.removeEventListener("input", l(this, Od)), l(this, fe)?.removeEventListener("input", l(this, vd)), l(this, fe)?.removeEventListener("change", l(this, yd));
}, ik = function(t) {
  t.stopPropagation();
  const i = t.target.closest("fig-dropdown")?.value ?? "";
  g(this, Tn, !0), this.setAttribute("value", i), g(this, Tn, !1), l(this, fe) && l(this, fe).setAttribute("value", i), u(this, Tt, iO).call(this), u(this, Tt, sO).call(this);
}, sk = function(t) {
  t.stopPropagation();
  const i = t.target.value ?? "";
  g(this, Tn, !0), this.setAttribute("value", i), g(this, Tn, !1), u(this, Tt, iO).call(this);
}, nk = function(t) {
  t.stopPropagation();
  const i = t.target.value ?? "";
  g(this, Tn, !0), this.setAttribute("value", i), g(this, Tn, !1), u(this, Tt, sO).call(this);
}, iO = function() {
  this.dispatchEvent(
    new CustomEvent("input", {
      bubbles: !0,
      cancelable: !0,
      detail: { value: this.value }
    })
  );
}, sO = function() {
  this.dispatchEvent(
    new CustomEvent("change", {
      bubbles: !0,
      cancelable: !0,
      detail: { value: this.value }
    })
  );
}, nO = function() {
  return (this.getAttribute("options") || "").split(",").map((t) => t.trim()).filter(Boolean);
}, rk = function() {
  return (this.getAttribute("aria-label") || this.getAttribute("placeholder") || "Combo input").trim();
}, rO = function() {
  return `${u(this, Tt, rk).call(this)} options`;
}, Hc = function() {
  l(this, fe) && l(this, zg).forEach((t) => {
    const i = this.getAttribute(t);
    i === null ? l(this, fe).removeAttribute(t) : l(this, fe).setAttribute(t, i);
  }), l(this, Be) && !l(this, Be).hasAttribute("aria-label") && l(this, Be).setAttribute("label", u(this, Tt, rO).call(this));
}, oO = function(t) {
  l(this, fe) && (t ? l(this, fe).setAttribute("disabled", "") : l(this, fe).removeAttribute("disabled")), l(this, Qn) && (t ? l(this, Qn).setAttribute("disabled", "") : l(this, Qn).removeAttribute("disabled")), l(this, Be) && (t ? l(this, Be).setAttribute("disabled", "") : l(this, Be).removeAttribute("disabled"));
}, zt(KS, "observedAttributes", [
  "options",
  "placeholder",
  "value",
  "disabled",
  "experimental",
  "aria-label",
  "aria-labelledby",
  "aria-describedby",
  "aria-invalid",
  "aria-required"
]);
customElements.define("fig-combo-input", KS);
var fo, Mh, Ih, Qe, lO, lk, aO, ak, hO, Kc, hk;
class ok extends HTMLElement {
  // Flag to prevent re-render during internal input
  constructor() {
    super();
    O(this, Qe);
    O(this, fo, "color");
    // 'color', 'gradient', 'image'
    O(this, Mh, null);
    O(this, Ih, !1);
    g(this, Mh, u(this, Qe, hk).bind(this));
  }
  static get observedAttributes() {
    return [
      "background",
      "size",
      "selected",
      "disabled",
      "alpha",
      "aria-label",
      "aria-labelledby",
      "aria-describedby"
    ];
  }
  connectedCallback() {
    u(this, Qe, hO).call(this), u(this, Qe, lO).call(this), u(this, Qe, Kc).call(this);
  }
  get background() {
    return this.getAttribute("background");
  }
  set background(t) {
    this.setAttribute("background", t);
  }
  focus() {
    this.input?.focus();
  }
  attributeChangedCallback(t, i, s) {
    if (i !== s)
      if (t === "background") {
        if (l(this, Ih)) {
          const r = /^(linear-gradient|radial-gradient|conic-gradient|repeating-|url)\s*\(/i.test(
            s
          );
          this.style.setProperty(
            "--chit-background",
            r ? s : `linear-gradient(${s}, ${s})`
          );
          return;
        }
        u(this, Qe, hO).call(this);
      } else t === "alpha" ? u(this, Qe, lO).call(this) : (t === "disabled" || t === "aria-label" || t === "aria-labelledby" || t === "aria-describedby") && u(this, Qe, Kc).call(this);
  }
  get alpha() {
    return this.getAttribute("alpha");
  }
  set alpha(t) {
    t == null ? this.removeAttribute("alpha") : this.setAttribute("alpha", t);
  }
}
fo = new WeakMap(), Mh = new WeakMap(), Ih = new WeakMap(), Qe = new WeakSet(), lO = function() {
  const t = this.getAttribute("alpha");
  t !== null ? this.style.setProperty("--alpha", t) : this.style.removeProperty("--alpha");
}, lk = function(t) {
  if (!t) return "color";
  const i = t.toLowerCase();
  return i.includes("gradient") ? "gradient" : i.includes("url(") ? "image" : "color";
}, aO = function(t) {
  if (!t) return "#D9D9D9";
  if (t.startsWith("#")) return t.slice(0, 7);
  try {
    const { ctx: i } = q0(1, 1);
    return i.fillStyle = t, i.fillStyle;
  } catch {
    return "#D9D9D9";
  }
}, ak = function(t) {
  if (!t || !t.includes("var(")) return t;
  const i = this.style.background;
  this.style.background = t;
  const s = getComputedStyle(this), r = s.backgroundImage, o = s.backgroundColor;
  return this.style.background = i, r && r !== "none" ? r : o || t;
}, hO = function() {
  const t = this.getAttribute("background") || "#D9D9D9", i = t.includes("var("), s = i ? u(this, Qe, ak).call(this, t) : t, r = u(this, Qe, lk).call(this, s);
  if (r !== l(this, fo) || !this.input)
    if (g(this, fo, r), this.setAttribute("data-type", l(this, fo)), this.input && this.input.removeEventListener("input", l(this, Mh)), l(this, fo) === "color") {
      const a = u(this, Qe, aO).call(this, s);
      this.innerHTML = `<div></div><input type="color" value="${a}" />`, this.input = this.querySelector("input"), i || this.input.addEventListener("input", l(this, Mh)), u(this, Qe, Kc).call(this);
    } else
      this.innerHTML = "<div></div>", this.input = null, u(this, Qe, Kc).call(this);
  else if (l(this, fo) === "color" && this.input) {
    const a = u(this, Qe, aO).call(this, s);
    this.input.value !== a && (this.input.value = a);
  }
  const o = /^(linear-gradient|radial-gradient|conic-gradient|repeating-|url)\s*\(/i.test(
    t
  );
  this.style.setProperty(
    "--chit-background",
    o ? t : `linear-gradient(${t}, ${t})`
  );
}, Kc = function() {
  const t = this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false";
  if (this.setAttribute("aria-disabled", t ? "true" : "false"), this.input) {
    this.input.disabled = t;
    const i = this.getAttribute("aria-labelledby"), s = this.getAttribute("aria-label") || "Color swatch", r = this.getAttribute("aria-describedby");
    i ? (this.input.setAttribute("aria-labelledby", i), this.input.removeAttribute("aria-label")) : (this.input.setAttribute("aria-label", s), this.input.removeAttribute("aria-labelledby")), r ? this.input.setAttribute("aria-describedby", r) : this.input.removeAttribute("aria-describedby"), this.removeAttribute("role"), this.removeAttribute("aria-hidden");
    return;
  }
  !this.hasAttribute("aria-label") && !this.hasAttribute("aria-labelledby") ? this.setAttribute("aria-hidden", "true") : (this.setAttribute("role", "img"), this.removeAttribute("aria-hidden"));
}, hk = function(t) {
  g(this, Ih, !0), this.setAttribute("background", t.target.value), g(this, Ih, !1);
};
customElements.define("fig-chit", ok);
class gQ extends ok {
}
customElements.define("fig-swatch", gQ);
var Fe, W, cs, Vt, je, ur, zs, Rh, xd, wd, Sd, wi, ql, Nl, Ui, Bl, jl, Vl, G, cO, cp, Jc, ck, uO, Qa, tu, No, uk, dk, up, dO, eu, fO, fk, pk, dp, gk, mk, bk;
class B0 extends HTMLElement {
  constructor() {
    super(...arguments);
    O(this, G);
    O(this, Fe, null);
    O(this, W, null);
    O(this, cs, null);
    O(this, Vt, null);
    O(this, je, null);
    O(this, ur, null);
    O(this, zs, null);
    O(this, Rh, u(this, G, pk).bind(this));
    O(this, xd, u(this, G, gk).bind(this));
    O(this, wd, u(this, G, mk).bind(this));
    O(this, Sd, u(this, G, bk).bind(this));
    O(this, wi, null);
    O(this, ql, null);
    O(this, Nl, null);
    O(this, Ui, null);
    O(this, Bl, null);
    O(this, jl, null);
    O(this, Vl, null);
  }
  static get observedAttributes() {
    return [
      "src",
      "type",
      "alt",
      "upload",
      "label",
      "aspect-ratio",
      "fit",
      "checkerboard",
      "controls",
      "autoplay",
      "loop",
      "muted",
      "poster",
      "aria-label",
      "aria-labelledby",
      "title"
    ];
  }
  get mediaKind() {
    return (this.getAttribute("type") || "image").toLowerCase() === "video" ? "video" : "image";
  }
  get src() {
    return l(this, Fe);
  }
  set src(t) {
    g(this, Fe, t || ""), t == null || t === "" ? this.removeAttribute("src") : this.setAttribute("src", t);
  }
  get file() {
    return l(this, zs);
  }
  /**
   * Returns a base64 data URL for the loaded image.
   * Requires a CORS-clean image (same-origin or with appropriate Access-Control headers);
   * cross-origin images without proper headers will throw a tainted-canvas error.
   */
  async getBase64() {
    if (this.mediaKind !== "image" || !u(this, G, cO).call(this) || !l(this, W)) return null;
    try {
      typeof l(this, W).decode == "function" ? await l(this, W).decode() : l(this, W).complete || await new Promise((r, o) => {
        l(this, W).addEventListener("load", r, { once: !0 }), l(this, W).addEventListener("error", o, { once: !0 });
      });
    } catch {
    }
    const t = l(this, W).naturalWidth, i = l(this, W).naturalHeight;
    if (!(t > 0) || !(i > 0)) return null;
    const s = document.createElement("canvas");
    return s.width = t, s.height = i, s.getContext("2d").drawImage(l(this, W), 0, 0), s.toDataURL();
  }
  connectedCallback() {
    g(this, Fe, this.getAttribute("src") || "");
    const t = this.getAttribute("aspect-ratio");
    t ? this.style.setProperty("--fig-media-aspect-ratio", t) : this.style.setProperty("--fig-media-aspect-ratio", "4/3");
    const i = this.getAttribute("fit");
    i && this.style.setProperty("--fig-media-fit", i), this.querySelectorAll("fig-chit[data-generated]").forEach((r) => r.remove()), u(this, G, Jc).call(this), u(this, G, uO).call(this), u(this, G, No).call(this), u(this, G, Qa).call(this), this.hasAttribute("upload") && this.getAttribute("upload") !== "false" && !this.querySelector("fig-input-file[data-generated]") && u(this, G, fO).call(this);
  }
  disconnectedCallback() {
    l(this, Vt)?.removeEventListener("change", l(this, Rh)), u(this, G, cp).call(this), u(this, G, eu).call(this), l(this, je) && (URL.revokeObjectURL(l(this, je)), g(this, je, null)), g(this, ur, null);
  }
  get mediaEl() {
    return l(this, W);
  }
  toggle() {
    !l(this, W) || this.mediaKind !== "video" || (l(this, W).paused || l(this, W).ended ? this.play() : this.pause());
  }
  play() {
    if (this.mediaKind !== "video" || !l(this, W)) return;
    const t = l(this, W).play();
    t && typeof t.catch == "function" && t.catch(() => {
    });
  }
  pause() {
    this.mediaKind !== "video" || !l(this, W) || l(this, W).pause();
  }
  attributeChangedCallback(t, i, s) {
    if (i !== s) {
      if (t === "src") {
        const r = s || "", o = r && (r === l(this, ur) || r === l(this, je));
        if (g(this, Fe, r), l(this, je) && !o && (URL.revokeObjectURL(l(this, je)), g(this, je, null), g(this, ur, null), g(this, zs, null)), u(this, G, No).call(this), l(this, Vt)) {
          const a = this.getAttribute("label") || "Upload";
          l(this, Vt).setAttribute("label", l(this, Fe) ? "Replace" : a), l(this, Fe) ? l(this, zs)?.name ? (l(this, Vt).removeAttribute("url"), l(this, Vt).setAttribute("filename", l(this, zs).name)) : (l(this, Vt).setAttribute("url", l(this, Fe)), l(this, Vt).removeAttribute("filename")) : (l(this, Vt).removeAttribute("url"), l(this, Vt).removeAttribute("filename"));
        }
      }
      if (t === "type" && (u(this, G, uO).call(this), u(this, G, No).call(this), l(this, Vt) && l(this, Vt).setAttribute(
        "accepts",
        this.mediaKind === "video" ? "video/*" : "image/*"
      )), ["alt", "aria-label", "aria-labelledby", "title"].includes(t) && u(this, G, Qa).call(this), t === "upload") {
        const r = s !== null && s !== "false";
        r && !l(this, Vt) ? u(this, G, fO).call(this) : r || u(this, G, fk).call(this);
      }
      if (t === "aspect-ratio" && (s ? this.style.setProperty("--fig-media-aspect-ratio", s) : this.style.removeProperty("--fig-media-aspect-ratio")), t === "fit" && (s ? this.style.setProperty("--fig-media-fit", s) : this.style.removeProperty("--fig-media-fit")), t === "label" && l(this, Vt)) {
        const r = this.getAttribute("label") || "Upload";
        l(this, Vt).setAttribute("label", l(this, Fe) ? "Replace" : r);
      }
      ["controls", "autoplay", "loop", "muted", "poster"].includes(t) && u(this, G, No).call(this);
    }
  }
}
Fe = new WeakMap(), W = new WeakMap(), cs = new WeakMap(), Vt = new WeakMap(), je = new WeakMap(), ur = new WeakMap(), zs = new WeakMap(), Rh = new WeakMap(), xd = new WeakMap(), wd = new WeakMap(), Sd = new WeakMap(), wi = new WeakMap(), ql = new WeakMap(), Nl = new WeakMap(), Ui = new WeakMap(), Bl = new WeakMap(), jl = new WeakMap(), Vl = new WeakMap(), G = new WeakSet(), cO = function() {
  return l(this, ur) || l(this, Fe) || "";
}, cp = function() {
  l(this, W) && l(this, W).tagName === "VIDEO" && (l(this, W).removeEventListener("play", l(this, xd)), l(this, W).removeEventListener("pause", l(this, wd)), l(this, W).removeEventListener("ended", l(this, Sd)));
}, Jc = function() {
  if (l(this, cs)?.isConnected) return;
  const t = this.querySelector(":scope > fig-preview");
  if (t) {
    g(this, cs, t);
    return;
  }
  const i = document.createElement("fig-preview");
  i.setAttribute("data-generated", ""), this.prepend(i), g(this, cs, i);
}, ck = function() {
  const t = this.mediaKind === "video" ? "video" : "img";
  return this.querySelector(`${t}:not([data-generated])`);
}, uO = function() {
  const t = u(this, G, ck).call(this);
  if (t) {
    u(this, G, Jc).call(this), l(this, W) && l(this, W) !== t && (u(this, G, cp).call(this), l(this, W).hasAttribute("data-generated") && l(this, W).remove()), g(this, W, t), l(this, cs) && t.parentElement !== l(this, cs) && l(this, cs).append(t), u(this, G, Qa).call(this);
    return;
  }
  u(this, G, Jc).call(this);
  const i = this.mediaKind === "video" ? "VIDEO" : "IMG";
  if (l(this, W) && l(this, W).tagName !== i && (u(this, G, cp).call(this), l(this, W).hasAttribute("data-generated") && l(this, W).remove(), g(this, W, null)), !l(this, W))
    if (this.mediaKind === "video") {
      const s = document.createElement("video");
      s.setAttribute("data-generated", ""), s.className = "fig-media-element", s.setAttribute("playsinline", ""), s.preload = "auto", l(this, cs).append(s), g(this, W, s), l(this, W).addEventListener("play", l(this, xd)), l(this, W).addEventListener("pause", l(this, wd)), l(this, W).addEventListener("ended", l(this, Sd));
      const r = () => {
        if (!l(this, W)?.autoplay)
          try {
            l(this, W).currentTime = 1e-3;
          } catch {
          }
      };
      l(this, W).addEventListener("loadedmetadata", r, { once: !0 });
    } else {
      const s = document.createElement("img");
      s.setAttribute("data-generated", ""), s.className = "fig-media-element", s.loading = "lazy", s.decoding = "async", s.alt = this.getAttribute("alt") || "", l(this, cs).append(s), g(this, W, s);
    }
}, Qa = function() {
  if (l(this, W)) {
    if (l(this, W).tagName === "IMG") {
      (this.hasAttribute("alt") || l(this, W).hasAttribute("data-generated")) && (l(this, W).alt = this.getAttribute("alt") || "");
      return;
    }
    l(this, W).tagName === "VIDEO" && ["aria-label", "aria-labelledby", "title"].forEach((t) => {
      const i = this.getAttribute(t);
      i === null ? l(this, W).removeAttribute(t) : l(this, W).setAttribute(t, i);
    });
  }
}, tu = function(t, i = !1) {
  return this.hasAttribute(t) ? this.getAttribute(t) !== "false" : i;
}, No = function() {
  if (!l(this, W) || !l(this, W).hasAttribute("data-generated")) return;
  const t = u(this, G, cO).call(this);
  if (l(this, W).getAttribute("src") !== t && (t ? l(this, W).setAttribute("src", t) : (l(this, W).removeAttribute("src"), l(this, W).tagName === "VIDEO" && l(this, W).load())), l(this, W).tagName === "IMG") {
    u(this, G, Qa).call(this);
    return;
  }
  const i = this.getAttribute("poster");
  i ? l(this, W).setAttribute("poster", i) : l(this, W).removeAttribute("poster"), l(this, W).controls = !1, l(this, W).removeAttribute("controls"), l(this, W).autoplay = u(this, G, tu).call(this, "autoplay", !1), l(this, W).loop = u(this, G, tu).call(this, "loop", !1), l(this, W).muted = u(this, G, tu).call(this, "muted", !1), l(this, W).playsInline = !0, u(this, G, Qa).call(this), u(this, G, uk).call(this);
}, uk = function() {
  if (this.mediaKind !== "video") {
    u(this, G, eu).call(this);
    return;
  }
  const t = this.querySelector(
    ":scope > fig-media-controls:not([data-generated])"
  );
  if (t) {
    l(this, wi) !== t && (u(this, G, eu).call(this), g(this, wi, t)), u(this, G, up).call(this);
    return;
  }
  u(this, G, tu).call(this, "controls", !1) ? u(this, G, dk).call(this) : u(this, G, eu).call(this);
}, dk = function() {
  if (l(this, wi) && l(this, wi).isConnected) {
    u(this, G, up).call(this);
    return;
  }
  const t = document.createElement("fig-media-controls");
  t.setAttribute("data-generated", ""), this.append(t), g(this, wi, t), u(this, G, up).call(this);
}, up = function() {
  if (!l(this, wi) || !l(this, W) || l(this, ql) === l(this, W) && l(this, Nl) === l(this, wi))
    return;
  u(this, G, dO).call(this);
  const t = l(this, wi), i = l(this, W);
  g(this, ql, i), g(this, Nl, t);
  let s = null;
  const r = () => {
    if (t.playing = !i.paused && !i.ended, Number.isFinite(i.duration) && (t.duration = i.duration), s !== null)
      if (Math.abs(i.currentTime - s) < 0.25)
        s = null;
      else
        return;
    t.time = i.currentTime || 0;
  }, o = () => {
    const c = i.play?.();
    c && typeof c.catch == "function" && c.catch(() => {
    });
  }, a = () => i.pause?.(), h = (c) => {
    const d = Number(c?.detail?.time);
    if (Number.isFinite(d)) {
      s = d;
      try {
        i.currentTime = d;
      } catch {
      }
    }
  };
  g(this, Ui, r), g(this, Bl, o), g(this, jl, a), g(this, Vl, h), i.addEventListener("play", r), i.addEventListener("pause", r), i.addEventListener("ended", r), i.addEventListener("timeupdate", r), i.addEventListener("loadedmetadata", r), i.addEventListener("durationchange", r), i.addEventListener("seeked", r), t.addEventListener("play", o), t.addEventListener("pause", a), t.addEventListener("seek", h), r();
}, dO = function() {
  const t = l(this, ql), i = l(this, Nl);
  t && l(this, Ui) && (t.removeEventListener("play", l(this, Ui)), t.removeEventListener("pause", l(this, Ui)), t.removeEventListener("ended", l(this, Ui)), t.removeEventListener("timeupdate", l(this, Ui)), t.removeEventListener("loadedmetadata", l(this, Ui)), t.removeEventListener("durationchange", l(this, Ui)), t.removeEventListener("seeked", l(this, Ui))), i && (l(this, Bl) && i.removeEventListener("play", l(this, Bl)), l(this, jl) && i.removeEventListener("pause", l(this, jl)), l(this, Vl) && i.removeEventListener("seek", l(this, Vl))), g(this, ql, null), g(this, Nl, null), g(this, Ui, null), g(this, Bl, null), g(this, jl, null), g(this, Vl, null);
}, eu = function() {
  u(this, G, dO).call(this), l(this, wi) && (l(this, wi).hasAttribute("data-generated") && l(this, wi).remove(), g(this, wi, null));
}, fO = function() {
  const t = document.createElement("fig-input-file");
  t.setAttribute("data-generated", ""), t.setAttribute("accepts", this.mediaKind === "video" ? "video/*" : "image/*"), t.setAttribute("variant", "overlay");
  const i = this.getAttribute("label") || "Upload";
  t.setAttribute("label", l(this, Fe) ? "Replace" : i), l(this, zs)?.name ? t.setAttribute("filename", l(this, zs).name) : l(this, Fe) && t.setAttribute("url", l(this, Fe)), t.addEventListener("change", l(this, Rh)), u(this, G, Jc).call(this), l(this, cs).append(t), g(this, Vt, t);
}, fk = function() {
  l(this, Vt) && (l(this, Vt).removeEventListener("change", l(this, Rh)), l(this, Vt).remove(), g(this, Vt, null));
}, pk = function(t) {
  if (t.target !== l(this, Vt)) return;
  const i = t.detail?.files?.[0], s = t.detail?.cleared === !0;
  if (!i) {
    if (l(this, je) && (URL.revokeObjectURL(l(this, je)), g(this, je, null)), g(this, zs, null), g(this, ur, null), s && (this.src = ""), u(this, G, No).call(this), l(this, Vt)) {
      const r = this.getAttribute("label") || "Upload";
      l(this, Vt).setAttribute("label", l(this, Fe) ? "Replace" : r), l(this, Vt).removeAttribute("filename"), l(this, Fe) ? l(this, Vt).setAttribute("url", l(this, Fe)) : l(this, Vt).removeAttribute("url");
    }
    this.dispatchEvent(
      new CustomEvent("change", { bubbles: !0, cancelable: !0 })
    );
    return;
  }
  l(this, je) && URL.revokeObjectURL(l(this, je)), g(this, zs, i), g(this, je, URL.createObjectURL(i)), g(this, ur, l(this, je)), u(this, G, No).call(this), this.dispatchEvent(
    new CustomEvent("loaded", {
      bubbles: !0,
      cancelable: !0,
      detail: { file: i, src: l(this, je) }
    })
  ), this.dispatchEvent(
    new CustomEvent("change", { bubbles: !0, cancelable: !0 })
  ), l(this, Vt) && (l(this, Vt).removeAttribute("url"), l(this, Vt).setAttribute("filename", i.name), l(this, Vt).setAttribute("label", "Replace"));
}, dp = function(t) {
  l(this, W) && this.dispatchEvent(
    new CustomEvent(t, {
      bubbles: !0,
      cancelable: !1,
      composed: !0,
      detail: {
        src: l(this, Fe) || "",
        currentTime: l(this, W).currentTime,
        duration: l(this, W).duration
      }
    })
  );
}, gk = function() {
  u(this, G, dp).call(this, "play");
}, mk = function() {
  u(this, G, dp).call(this, "pause");
}, bk = function() {
  u(this, G, dp).call(this, "ended");
};
customElements.define("fig-media", B0);
class mQ extends B0 {
  get mediaKind() {
    return "image";
  }
}
customElements.define("fig-image", mQ);
class bQ extends B0 {
  get mediaKind() {
    return "video";
  }
}
customElements.define("fig-video", bQ);
var Yl, kd, dr, Dh, Zh, Xh, Ue, Ok, iu, pO, gO, mO;
class OQ extends HTMLElement {
  constructor() {
    super(...arguments);
    O(this, Ue);
    O(this, Yl, null);
    O(this, kd, null);
    O(this, dr, null);
    O(this, Dh, null);
    O(this, Zh, !1);
    O(this, Xh, !1);
  }
  static get observedAttributes() {
    return ["playing", "duration", "time"];
  }
  connectedCallback() {
    u(this, Ue, Ok).call(this), u(this, Ue, gO).call(this), u(this, Ue, mO).call(this);
  }
  get playing() {
    return this.hasAttribute("playing") && this.getAttribute("playing") !== "false";
  }
  set playing(t) {
    t ? this.setAttribute("playing", "") : this.removeAttribute("playing");
  }
  get duration() {
    const t = Number(this.getAttribute("duration"));
    return Number.isFinite(t) && t >= 0 ? t : 0;
  }
  set duration(t) {
    const i = Number(t);
    if (!Number.isFinite(i) || i < 0) {
      this.removeAttribute("duration");
      return;
    }
    this.setAttribute("duration", String(i));
  }
  get time() {
    const t = Number(this.getAttribute("time"));
    return Number.isFinite(t) && t >= 0 ? t : 0;
  }
  set time(t) {
    const i = Number(t);
    if (!Number.isFinite(i) || i < 0) {
      this.removeAttribute("time");
      return;
    }
    this.setAttribute("time", String(i));
  }
  attributeChangedCallback(t) {
    l(this, Xh) && (t === "playing" && u(this, Ue, gO).call(this), (t === "duration" || t === "time") && u(this, Ue, mO).call(this));
  }
  toggle() {
    const t = !this.playing;
    this.playing = t, this.dispatchEvent(
      new CustomEvent(t ? "play" : "pause", {
        bubbles: !0,
        composed: !0,
        detail: { playing: t }
      })
    );
  }
  play() {
    this.playing || this.toggle();
  }
  pause() {
    this.playing && this.toggle();
  }
}
Yl = new WeakMap(), kd = new WeakMap(), dr = new WeakMap(), Dh = new WeakMap(), Zh = new WeakMap(), Xh = new WeakMap(), Ue = new WeakSet(), Ok = function() {
  if (l(this, Xh)) return;
  g(this, Xh, !0), this.hasAttribute("role") || this.setAttribute("role", "group"), !this.hasAttribute("aria-label") && !this.hasAttribute("aria-labelledby") && this.setAttribute("aria-label", "Media controls");
  const t = document.createElement("fig-tooltip");
  t.setAttribute("text", "Play");
  const i = document.createElement("fig-button");
  i.setAttribute("variant", "ghost"), i.setAttribute("size", "small"), i.setAttribute("icon", "true"), i.setAttribute("aria-label", "Play");
  const s = nn("play", {
    className: "fig-media-controls-play-icon"
  });
  i.append(s), t.append(i), i.addEventListener("click", (h) => {
    h.preventDefault(), h.stopPropagation(), this.toggle();
  });
  const r = document.createElement("fig-slider");
  r.setAttribute("text", "false"), r.setAttribute("min", "0"), r.setAttribute("max", String(this.duration)), r.setAttribute("step", "1"), r.setAttribute("value", String(this.time)), r.setAttribute("full", ""), r.setAttribute("aria-label", "Seek"), r.setAttribute(
    "aria-valuetext",
    u(this, Ue, pO).call(this, this.time, this.duration)
  );
  const o = document.createElement("span");
  o.className = "fig-media-controls-time", o.textContent = u(this, Ue, iu).call(this, this.time);
  const a = (h) => {
    const c = h.currentTarget, d = Number(c?.value);
    Number.isFinite(d) && (g(this, Zh, !0), this.setAttribute("time", String(d)), this.dispatchEvent(
      new CustomEvent("seek", {
        bubbles: !0,
        composed: !0,
        detail: { time: d }
      })
    ), requestAnimationFrame(() => {
      g(this, Zh, !1);
    }));
  };
  r.addEventListener("input", a), r.addEventListener("change", a), this.append(t, r, o), g(this, Yl, i), g(this, kd, t), g(this, dr, r), g(this, Dh, o);
}, iu = function(t) {
  (!Number.isFinite(t) || t < 0) && (t = 0);
  const i = Math.floor(t), s = Math.floor(i / 60), r = i % 60;
  return `${String(s).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}, pO = function(t, i = 0) {
  const s = u(this, Ue, iu).call(this, t);
  return !Number.isFinite(i) || i <= 0 ? s : `${s} of ${u(this, Ue, iu).call(this, i)}`;
}, gO = function() {
  if (!l(this, Yl)) return;
  const t = this.playing;
  l(this, Yl).setAttribute("aria-label", t ? "Pause" : "Play"), l(this, kd)?.setAttribute("text", t ? "Pause" : "Play");
  const i = l(this, Yl).querySelector(".fig-media-controls-play-icon");
  i && i.setAttribute("name", t ? "pause" : "play");
}, mO = function() {
  if (!l(this, dr)) return;
  const t = this.duration;
  Number(l(this, dr).getAttribute("max")) !== t && l(this, dr).setAttribute("max", String(t));
  const i = this.time;
  l(this, Zh) || l(this, dr).setAttribute("value", String(i)), l(this, dr).setAttribute(
    "aria-valuetext",
    u(this, Ue, pO).call(this, i, t)
  ), l(this, Dh) && (l(this, Dh).textContent = u(this, Ue, iu).call(this, i));
};
customElements.define("fig-media-controls", OQ);
var Oe, _0, Hi, us, Ft, Si, Zi, yk, fp, zh, Ad, $d, Cd, Pd, Ta;
class vk extends HTMLElement {
  constructor() {
    super(...arguments);
    O(this, Zi);
    O(this, Oe, null);
    O(this, _0, null);
    O(this, Hi, null);
    O(this, us, null);
    O(this, Ft, null);
    O(this, Si, null);
    O(this, zh, () => {
      l(this, Oe).files.length > 0 && (g(this, Si, l(this, Oe).files), this.removeAttribute("url"), u(this, Zi, Ta).call(this), u(this, Zi, fp).call(this));
    });
    O(this, Ad, (t) => {
      t.stopPropagation(), this.clear();
    });
    O(this, $d, (t) => {
      t.preventDefault(), this.hasAttribute("dragover") || (this.setAttribute("dragover", ""), l(this, Ft) && (l(this, Ft).dataset.prevText = l(this, Ft).textContent, l(this, Ft).textContent = "Drop file"));
    });
    O(this, Cd, () => {
      this.removeAttribute("dragover"), l(this, Ft) && l(this, Ft).dataset.prevText !== void 0 && (l(this, Ft).textContent = l(this, Ft).dataset.prevText, delete l(this, Ft).dataset.prevText);
    });
    O(this, Pd, (t) => {
      if (t.preventDefault(), this.removeAttribute("dragover"), l(this, Ft) && l(this, Ft).dataset.prevText !== void 0 && (l(this, Ft).textContent = l(this, Ft).dataset.prevText, delete l(this, Ft).dataset.prevText), this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false")
        return;
      const i = this.getAttribute("accepts");
      let s = Array.from(t.dataTransfer.files);
      if (i) {
        const o = i.split(",").map((a) => a.trim().toLowerCase());
        s = s.filter((a) => {
          const h = "." + a.name.split(".").pop().toLowerCase(), c = a.type.toLowerCase();
          return o.some(
            (d) => d === h || d === c || d.endsWith("/*") && c.startsWith(d.slice(0, -1))
          );
        });
      }
      if (this.hasAttribute("multiple") || (s = s.slice(0, 1)), s.length === 0) return;
      const r = new DataTransfer();
      s.forEach((o) => r.items.add(o)), g(this, Si, r.files), l(this, Oe) && (l(this, Oe).files = r.files), this.removeAttribute("url"), u(this, Zi, Ta).call(this), u(this, Zi, fp).call(this);
    });
  }
  get files() {
    return l(this, Si);
  }
  get value() {
    return l(this, Si) && l(this, Si).length > 0 ? l(this, Si).length === 1 ? l(this, Si)[0].name : `${l(this, Si).length} files` : l(this, Zi, yk);
  }
  connectedCallback() {
    u(this, Zi, Ta).call(this), this.addEventListener("dragover", l(this, $d)), this.addEventListener("dragleave", l(this, Cd)), this.addEventListener("drop", l(this, Pd));
  }
  disconnectedCallback() {
    l(this, Oe)?.removeEventListener("change", l(this, zh)), l(this, Hi)?.removeEventListener("click", l(this, Ad)), this.removeEventListener("dragover", l(this, $d)), this.removeEventListener("dragleave", l(this, Cd)), this.removeEventListener("drop", l(this, Pd));
  }
  attributeChangedCallback(t, i, s) {
    i !== s && u(this, Zi, Ta).call(this);
  }
  clear() {
    g(this, Si, null), l(this, Oe) && (l(this, Oe).value = ""), this.removeAttribute("url"), this.removeAttribute("filename"), u(this, Zi, Ta).call(this), u(this, Zi, fp).call(this, { cleared: !0 });
  }
}
Oe = new WeakMap(), _0 = new WeakMap(), Hi = new WeakMap(), us = new WeakMap(), Ft = new WeakMap(), Si = new WeakMap(), Zi = new WeakSet(), yk = function() {
  const t = this.getAttribute("filename");
  if (t) return t;
  const i = this.getAttribute("url");
  if (!i) return "";
  try {
    const r = new URL(i, location.href).pathname.split("/").pop();
    return r ? decodeURIComponent(r) : i;
  } catch {
    return i;
  }
}, fp = function(t = {}) {
  const i = { files: l(this, Si), ...t };
  this.dispatchEvent(new CustomEvent("input", { detail: i, bubbles: !0 })), this.dispatchEvent(new CustomEvent("change", { detail: i, bubbles: !0 }));
}, zh = new WeakMap(), Ad = new WeakMap(), $d = new WeakMap(), Cd = new WeakMap(), Pd = new WeakMap(), Ta = function() {
  const t = this.getAttribute("accepts") || "", i = this.getAttribute("label") || "Upload", s = this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false", r = this.hasAttribute("multiple"), o = this.getAttribute("variant") || "input", a = l(this, Si) && l(this, Si).length > 0 || !!this.getAttribute("url") || !!this.getAttribute("filename");
  if (this.innerHTML = "", a) {
    const h = t ? `Accepts ${t.split(",").map((m) => m.trim()).join(", ")}` : "";
    g(this, Ft, document.createElement("fig-button")), l(this, Ft).setAttribute("variant", o), l(this, Ft).setAttribute("type", "upload"), l(this, Ft).className = "fig-input-file-filename", s && l(this, Ft).setAttribute("disabled", "");
    const c = document.createElement("fig-truncate");
    c.setAttribute("position", "middle"), c.setAttribute("tooltip", "");
    const d = this.value, f = d.lastIndexOf(".");
    f > 0 && c.setAttribute("tail", d.slice(f)), c.textContent = d, l(this, Ft).appendChild(c), g(this, Oe, document.createElement("input")), l(this, Oe).type = "file", l(this, Oe).title = "", t && l(this, Oe).setAttribute("accept", t), r && l(this, Oe).setAttribute("multiple", ""), l(this, Oe).addEventListener("change", l(this, zh)), l(this, Ft).appendChild(l(this, Oe)), h ? (g(this, us, document.createElement("fig-tooltip")), l(this, us).setAttribute("text", h), l(this, us).appendChild(l(this, Ft)), this.appendChild(l(this, us))) : this.appendChild(l(this, Ft));
    const p = document.createElement("fig-tooltip");
    p.setAttribute("text", "Remove"), g(this, Hi, document.createElement("fig-button")), l(this, Hi).setAttribute("variant", o === "overlay" ? "overlay" : "ghost"), l(this, Hi).setAttribute("icon", "true"), l(this, Hi).setAttribute("aria-label", "Remove"), l(this, Hi).className = "fig-input-file-clear", s && l(this, Hi).setAttribute("disabled", ""), l(this, Hi).replaceChildren(nn("minus")), l(this, Hi).addEventListener("click", l(this, Ad)), p.appendChild(l(this, Hi)), this.appendChild(p);
  } else {
    const h = t ? `Accepts ${t.split(",").map((c) => c.trim()).join(", ")}` : "";
    h && (g(this, us, document.createElement("fig-tooltip")), l(this, us).setAttribute("text", h)), g(this, Ft, document.createElement("fig-button")), l(this, Ft).setAttribute("variant", o), l(this, Ft).setAttribute("type", "upload"), l(this, Ft).textContent = i, s && l(this, Ft).setAttribute("disabled", ""), g(this, Oe, document.createElement("input")), l(this, Oe).type = "file", l(this, Oe).title = "", t && l(this, Oe).setAttribute("accept", t), r && l(this, Oe).setAttribute("multiple", ""), l(this, Oe).addEventListener("change", l(this, zh)), l(this, Ft).appendChild(l(this, Oe)), l(this, us) ? (l(this, us).appendChild(l(this, Ft)), this.appendChild(l(this, us))) : this.appendChild(l(this, Ft));
  }
}, zt(vk, "observedAttributes", ["accepts", "label", "disabled", "multiple", "variant", "url", "filename"]);
customElements.define("fig-input-file", vk);
var pe, ge, ie, se, Wl, Ki, ei, _h, fr, pr, Ve, Ye, Gl, Ul, Ji, gr, ki, mr, ds, fs, _s, Mi, br, Or, po, Hl, Fh, qh, Qd, $, OO, Bo, vO, va, yO, su, jo, xk, wk, Sk, xO, kk, Ak, $k, Ck, nu, ru, Pk, Td, zr, $s, wO, Qk, Tk, Ek, Lk, Ea, gn, Mk, SO, ou, Ik, kO, Rk, Dk, lu, Cs, Zk, AO, Xk, au, hu;
const Yi = class Yi extends HTMLElement {
  constructor() {
    super(...arguments);
    O(this, $);
    O(this, pe, { x: 0.42, y: 0 });
    O(this, ge, { x: 0.58, y: 1 });
    O(this, ie, { stiffness: 200, damping: 15, mass: 1 });
    O(this, se, "bezier");
    O(this, Wl, 2);
    O(this, Ki, null);
    O(this, ei, null);
    O(this, _h, null);
    O(this, fr, null);
    O(this, pr, null);
    O(this, Ve, null);
    O(this, Ye, null);
    O(this, Gl, null);
    O(this, Ul, null);
    O(this, Ji, null);
    O(this, gr, null);
    O(this, ki, null);
    O(this, mr, null);
    O(this, ds, 0.8);
    O(this, fs, 200);
    O(this, _s, 200);
    O(this, Mi, null);
    O(this, br, null);
    O(this, Or, null);
    O(this, po, 5);
    O(this, Hl, 2);
    O(this, Fh, 10);
    O(this, qh, 10);
    O(this, Qd, 3);
    O(this, Td, { minVal: 0, maxVal: 1.2, totalTime: 1 });
  }
  static get observedAttributes() {
    return ["value", "precision", "aspect-ratio", "edit"];
  }
  connectedCallback() {
    g(this, Wl, parseInt(this.getAttribute("precision") || "2")), bs(this, "--aspect-ratio", this.getAttribute("aspect-ratio"));
    const t = this.getAttribute("value");
    t && u(this, $, OO).call(this, t), g(this, ki, u(this, $, Bo).call(this)), u(this, $, jo).call(this), u(this, $, Ck).call(this);
  }
  disconnectedCallback() {
    g(this, Ki, null), l(this, Or) && (l(this, Or).disconnect(), g(this, Or, null));
  }
  attributeChangedCallback(t, i, s) {
    if (i !== s) {
      if (t === "aspect-ratio") {
        bs(this, "--aspect-ratio", s), l(this, ei) && (u(this, $, nu).call(this), u(this, $, $s).call(this));
        return;
      }
      if (t === "edit") {
        this.isConnected && u(this, $, jo).call(this);
        return;
      }
      if (t === "value" && s) {
        const r = l(this, se);
        u(this, $, OO).call(this, s), g(this, ki, u(this, $, Bo).call(this)), r !== l(this, se) && u(this, $, su).call(this) ? u(this, $, jo).call(this) : (l(this, ei) && u(this, $, $s).call(this), u(this, $, Ea).call(this), u(this, $, gn).call(this));
      }
      t === "precision" && g(this, Wl, parseInt(s || "2"));
    }
  }
  get value() {
    if (l(this, se) === "spring") {
      const { stiffness: i, damping: s, mass: r } = l(this, ie);
      return `spring(${i}, ${s}, ${r})`;
    }
    const t = l(this, Wl);
    return `${l(this, pe).x.toFixed(t)}, ${l(this, pe).y.toFixed(t)}, ${l(this, ge).x.toFixed(t)}, ${l(this, ge).y.toFixed(t)}`;
  }
  get cssValue() {
    if (l(this, se) === "spring") {
      const i = u(this, $, vO).call(this), r = Math.max(1, Math.floor(i.length / 20)), o = [];
      for (let a = 0; a < i.length; a += r)
        o.push(i[a].value.toFixed(3));
      return i.length > 0 && o.push(i[i.length - 1].value.toFixed(3)), `linear(${o.join(", ")})`;
    }
    const t = l(this, Wl);
    return `cubic-bezier(${l(this, pe).x.toFixed(t)}, ${l(this, pe).y.toFixed(t)}, ${l(this, ge).x.toFixed(t)}, ${l(this, ge).y.toFixed(t)})`;
  }
  get preset() {
    return l(this, ki);
  }
  set value(t) {
    this.setAttribute("value", t);
  }
  static curveIcon(t, i, s, r, o = 24) {
    const h = (o - 12) / 2, c = 48, d = [], f = (C, T, Z, et, K) => {
      const gt = 1 - K;
      return gt * gt * gt * C + 3 * gt * gt * K * T + 3 * gt * K * K * Z + K * K * K * et;
    };
    for (let C = 0; C <= c; C++) {
      const T = C / c;
      d.push({
        x: f(0, t, s, 1, T),
        y: f(0, i, r, 1, T)
      });
    }
    let p = 1 / 0, m = -1 / 0, b = 1 / 0, v = -1 / 0;
    for (const C of d)
      C.x < p && (p = C.x), C.x > m && (m = C.x), C.y < b && (b = C.y), C.y > v && (v = C.y);
    const y = Math.max(m - p, 1e-6), x = Math.max(v - b, 1e-6), k = (C) => h + (C - p) / y * 12, A = (C) => h + (1 - (C - b) / x) * 12;
    let I = "";
    for (let C = 0; C < d.length; C++) {
      const T = k(d[C].x), Z = A(d[C].y);
      I += `${C === 0 ? "M" : "L"}${T.toFixed(1)},${Z.toFixed(1)}`;
    }
    return `<svg width="${o}" height="${o}" viewBox="0 0 ${o} ${o}" fill="none"><path d="${I}" stroke="currentColor" stroke-width="1" stroke-linecap="round"/></svg>`;
  }
};
pe = new WeakMap(), ge = new WeakMap(), ie = new WeakMap(), se = new WeakMap(), Wl = new WeakMap(), Ki = new WeakMap(), ei = new WeakMap(), _h = new WeakMap(), fr = new WeakMap(), pr = new WeakMap(), Ve = new WeakMap(), Ye = new WeakMap(), Gl = new WeakMap(), Ul = new WeakMap(), Ji = new WeakMap(), gr = new WeakMap(), ki = new WeakMap(), mr = new WeakMap(), ds = new WeakMap(), fs = new WeakMap(), _s = new WeakMap(), Mi = new WeakMap(), br = new WeakMap(), Or = new WeakMap(), po = new WeakMap(), Hl = new WeakMap(), Fh = new WeakMap(), qh = new WeakMap(), Qd = new WeakMap(), $ = new WeakSet(), OO = function(t) {
  const i = t.match(
    /^spring\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)$/
  );
  if (i)
    return g(this, se, "spring"), l(this, ie).stiffness = parseFloat(i[1]), l(this, ie).damping = parseFloat(i[2]), l(this, ie).mass = parseFloat(i[3]), !0;
  const s = t.split(",").map((r) => parseFloat(r.trim()));
  return s.length >= 4 && s.every((r) => !isNaN(r)) ? (g(this, se, "bezier"), l(this, pe).x = s[0], l(this, pe).y = s[1], l(this, ge).x = s[2], l(this, ge).y = s[3], !0) : !1;
}, Bo = function() {
  if (l(this, se) === "bezier") {
    for (const i of Yi.PRESETS)
      if (!(i.type !== "bezier" || !i.value) && Math.abs(l(this, pe).x - i.value[0]) < 1e-3 && Math.abs(l(this, pe).y - i.value[1]) < 1e-3 && Math.abs(l(this, ge).x - i.value[2]) < 1e-3 && Math.abs(l(this, ge).y - i.value[3]) < 1e-3)
        return i.name;
    return "Custom bezier";
  }
  for (const i of Yi.PRESETS)
    if (!(i.type !== "spring" || !i.spring) && Math.abs(l(this, ie).stiffness - i.spring.stiffness) < 1e-3 && Math.abs(l(this, ie).damping - i.spring.damping) < 1e-3 && Math.abs(l(this, ie).mass - i.spring.mass) < 1e-3)
      return i.name;
  return "Custom spring";
}, // --- Spring simulation ---
vO = function() {
  const { stiffness: t, damping: i, mass: s } = l(this, ie), r = 4e-3, o = 5, a = [];
  let h = 0, c = 0;
  for (let d = 0; d <= o; d += r) {
    const f = -t * (h - 1) - i * c;
    if (c += f / s * r, h += c * r, a.push({ t: d, value: h }), d > 0.1 && Math.abs(h - 1) < 5e-4 && Math.abs(c) < 5e-4)
      break;
  }
  return a;
}, va = new WeakSet(), yO = function(t, i = 24) {
  const { stiffness: s, damping: r, mass: o } = t, a = 4e-3, h = 5, c = [];
  let d = 0, f = 0;
  for (let I = 0; I <= h; I += a) {
    const C = -s * (d - 1) - r * f;
    if (f += C / o * a, d += f * a, c.push({ t: I, value: d }), I > 0.1 && Math.abs(d - 1) < 1e-3 && Math.abs(f) < 1e-3) break;
  }
  const p = c[c.length - 1].t || 1;
  let m = 1;
  for (const I of c) I.value > m && (m = I.value);
  let b = 0;
  for (const I of c) I.value < b && (b = I.value);
  const v = Math.max(m - b, 1), y = 6, x = i - y * 2, k = Math.max(1, Math.floor(c.length / 30));
  let A = "";
  for (let I = 0; I < c.length; I += k) {
    const C = y + c[I].t / p * x, T = y + (1 - (c[I].value - b) / v) * x;
    A += (I === 0 ? "M" : "L") + C.toFixed(1) + "," + T.toFixed(1);
  }
  return `<svg width="${i}" height="${i}" viewBox="0 0 ${i} ${i}" fill="none"><path d="${A}" stroke="currentColor" stroke-width="1" stroke-linecap="round" fill="none"/></svg>`;
}, // --- Rendering ---
su = function() {
  return this.getAttribute("edit") !== "false";
}, jo = function() {
  this.classList.toggle("spring-mode", l(this, se) === "spring"), this.classList.toggle("bezier-mode", l(this, se) !== "spring"), u(this, $, kk).call(this), this.innerHTML = u(this, $, Sk).call(this), u(this, $, Ak).call(this), l(this, ei) && (u(this, $, $k).call(this), u(this, $, nu).call(this), u(this, $, $s).call(this)), u(this, $, gn).call(this), u(this, $, Zk).call(this);
}, xk = function(t) {
  return String(t).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}, wk = function() {
  var s;
  let t = "", i;
  for (const r of Yi.PRESETS) {
    if (!u(this, $, su).call(this) && !r.value && !r.spring) continue;
    r.group !== i && (i !== void 0 && (t += "</optgroup>"), r.group && (t += `<optgroup label="${r.group}">`), i = r.group);
    let o;
    if (r.type === "spring") {
      const h = r.spring || l(this, ie);
      o = u(s = Yi, va, yO).call(s, h);
    } else {
      const h = r.value || [
        l(this, pe).x,
        l(this, pe).y,
        l(this, ge).x,
        l(this, ge).y
      ];
      o = Yi.curveIcon(...h);
    }
    const a = r.name === l(this, ki) ? " selected" : "";
    t += `<option value="${r.name}"${a}>${o} ${r.name}</option>`;
  }
  return i && (t += "</optgroup>"), `<fig-dropdown class="fig-easing-curve-dropdown" full experimental="modern">${t}</fig-dropdown>`;
}, Sk = function() {
  var r;
  const i = u(this, $, wk).call(this);
  if (!u(this, $, su).call(this)) return i;
  const s = `<fig-input-text class="fig-easing-curve-value-input" value="${u(r = Yi, va, xk).call(r, this.value)}" full></fig-input-text>`;
  return l(this, se) === "spring" ? `${i}<div class="fig-easing-curve-svg-container"><svg viewBox="0 0 200 200" class="fig-easing-curve-svg">
        <rect class="fig-easing-curve-bounds" x="0" y="0" width="200" height="200"/>
        <line class="fig-easing-curve-target" x1="0" y1="40" x2="200" y2="40"/>
        <line class="fig-easing-curve-diagonal" x1="0" y1="180" x2="0" y2="180"/>
        <path class="fig-easing-curve-path"/>
        <foreignObject class="fig-easing-curve-handle" data-handle="bounce" width="20" height="20"><fig-handle size="small" aria-label="Spring bounce handle"></fig-handle></foreignObject>
        <foreignObject class="fig-easing-curve-handle fig-easing-curve-duration-bar" data-handle="duration" width="20" height="20"><fig-handle size="small" aria-label="Spring duration handle"></fig-handle></foreignObject>
      </svg></div>${s}` : `${i}<div class="fig-easing-curve-svg-container"><svg viewBox="0 0 200 200" class="fig-easing-curve-svg">
      <rect class="fig-easing-curve-bounds" x="0" y="0" width="200" height="200"/>
      <line class="fig-easing-curve-diagonal" x1="0" y1="200" x2="200" y2="0"/>
      <line class="fig-easing-curve-arm" data-arm="1"/>
      <line class="fig-easing-curve-arm" data-arm="2"/>
      <path class="fig-easing-curve-path"/>
      <circle class="fig-easing-curve-endpoint" data-endpoint="start" r="${l(this, Hl)}"/>
      <circle class="fig-easing-curve-endpoint" data-endpoint="end" r="${l(this, Hl)}"/>
      <foreignObject class="fig-easing-curve-handle" data-handle="1" width="20" height="20"><fig-handle size="small" aria-label="First easing control point"></fig-handle></foreignObject>
      <foreignObject class="fig-easing-curve-handle" data-handle="2" width="20" height="20"><fig-handle size="small" aria-label="Second easing control point"></fig-handle></foreignObject>
    </svg></div>${s}`;
}, xO = function(t, i) {
  const s = getComputedStyle(this).getPropertyValue(t).trim();
  if (!s) return i;
  const r = Number.parseFloat(s);
  return Number.isFinite(r) ? r : i;
}, kk = function() {
  g(this, Hl, u(this, $, xO).call(this, "--easing-bezier-endpoint-radius", l(this, Hl))), g(this, Qd, u(this, $, xO).call(this, "--easing-duration-bar-radius", l(this, Qd)));
}, Ak = function() {
  g(this, ei, this.querySelector(".fig-easing-curve-svg")), g(this, _h, this.querySelector(".fig-easing-curve-path")), g(this, fr, this.querySelector('[data-arm="1"]')), g(this, pr, this.querySelector('[data-arm="2"]')), g(this, Ve, this.querySelector('[data-handle="1"]') || this.querySelector('[data-handle="bounce"]')), g(this, Ye, this.querySelector('[data-handle="2"]') || this.querySelector('[data-handle="duration"]')), g(this, Gl, this.querySelector('[data-endpoint="start"]')), g(this, Ul, this.querySelector('[data-endpoint="end"]')), g(this, Ji, this.querySelector(".fig-easing-curve-dropdown")), g(this, gr, this.querySelector(".fig-easing-curve-value-input")), g(this, mr, this.querySelector(".fig-easing-curve-target")), g(this, Mi, this.querySelector(".fig-easing-curve-bounds")), g(this, br, this.querySelector(".fig-easing-curve-diagonal"));
}, $k = function() {
  const t = l(this, Ve)?.querySelector("fig-handle"), i = l(this, Ye)?.querySelector("fig-handle");
  if (t) {
    const s = t.offsetWidth || l(this, po) * 2, r = t.offsetHeight || l(this, po) * 2;
    g(this, po, Math.max(s, r) / 2), l(this, Ve).setAttribute("width", s), l(this, Ve).setAttribute("height", r);
  }
  if (i) {
    const s = i.offsetWidth || l(this, Fh), r = i.offsetHeight || l(this, qh);
    l(this, se) === "spring" && (g(this, Fh, s), g(this, qh, r)), l(this, Ye).setAttribute("width", s), l(this, Ye).setAttribute("height", r);
  }
}, Ck = function() {
  l(this, Or) || !window.ResizeObserver || (g(this, Or, new ResizeObserver(() => {
    u(this, $, nu).call(this) && u(this, $, $s).call(this);
  })), l(this, Or).observe(this));
}, nu = function() {
  if (!l(this, ei)) return !1;
  const t = l(this, ei).getBoundingClientRect(), i = Math.max(1, Math.round(t.width || 200)), s = Math.max(1, Math.round(t.height || 200)), r = i !== l(this, fs) || s !== l(this, _s);
  return g(this, fs, i), g(this, _s, s), l(this, ei).setAttribute("viewBox", `0 0 ${i} ${s}`), r;
}, // --- Coordinate helpers ---
ru = function(t, i) {
  return { x: t * l(this, fs), y: (1 - i) * l(this, _s) };
}, Pk = function(t, i) {
  return { x: t / l(this, fs), y: 1 - i / l(this, _s) };
}, Td = new WeakMap(), zr = function(t, i) {
  const r = l(this, _s) - 40, { minVal: o, maxVal: a } = l(this, Td), h = a - o || 1;
  return {
    x: t * l(this, fs),
    y: 20 + (1 - (i - o) / h) * r
  };
}, // --- Path updates ---
$s = function() {
  u(this, $, nu).call(this), l(this, se) === "spring" ? u(this, $, Ek).call(this) : u(this, $, Qk).call(this);
}, wO = function() {
  l(this, fr)?.classList.toggle(
    "is-active",
    l(this, se) === "bezier" && l(this, Ki) === 1
  ), l(this, pr)?.classList.toggle(
    "is-active",
    l(this, se) === "bezier" && l(this, Ki) === 2
  );
}, Qk = function() {
  l(this, Mi) && (l(this, Mi).setAttribute("x", "0"), l(this, Mi).setAttribute("y", "0"), l(this, Mi).setAttribute("width", l(this, fs)), l(this, Mi).setAttribute("height", l(this, _s))), l(this, br) && (l(this, br).setAttribute("x1", "0"), l(this, br).setAttribute("y1", l(this, _s)), l(this, br).setAttribute("x2", l(this, fs)), l(this, br).setAttribute("y2", "0"));
  const t = u(this, $, ru).call(this, 0, 0), i = u(this, $, ru).call(this, l(this, pe).x, l(this, pe).y), s = u(this, $, ru).call(this, l(this, ge).x, l(this, ge).y), r = u(this, $, ru).call(this, 1, 1);
  l(this, _h).setAttribute(
    "d",
    `M${t.x},${t.y} C${i.x},${i.y} ${s.x},${s.y} ${r.x},${r.y}`
  ), l(this, fr).setAttribute("x1", t.x), l(this, fr).setAttribute("y1", t.y), l(this, fr).setAttribute("x2", i.x), l(this, fr).setAttribute("y2", i.y), l(this, pr).setAttribute("x1", r.x), l(this, pr).setAttribute("y1", r.y), l(this, pr).setAttribute("x2", s.x), l(this, pr).setAttribute("y2", s.y);
  const o = l(this, po);
  l(this, Ve).setAttribute("x", i.x - o), l(this, Ve).setAttribute("y", i.y - o), l(this, Ye).setAttribute("x", s.x - o), l(this, Ye).setAttribute("y", s.y - o), l(this, Gl) && (l(this, Gl).setAttribute("cx", t.x), l(this, Gl).setAttribute("cy", t.y)), l(this, Ul) && (l(this, Ul).setAttribute("cx", r.x), l(this, Ul).setAttribute("cy", r.y)), u(this, $, Tk).call(this);
}, Tk = function() {
  if (!l(this, ei) || !l(this, Ve) || !l(this, Ye)) return;
  const t = l(this, pe).y >= l(this, ge).y ? [l(this, Ve), l(this, Ye)] : [l(this, Ye), l(this, Ve)];
  for (const i of t)
    l(this, ei).append(i);
}, Ek = function() {
  l(this, Mi) && (l(this, Mi).setAttribute("x", "0"), l(this, Mi).setAttribute("y", "0"), l(this, Mi).setAttribute("width", l(this, fs)), l(this, Mi).setAttribute("height", l(this, _s)));
  const t = u(this, $, vO).call(this);
  if (!t.length) return;
  const i = t[t.length - 1].t || 1;
  let s = 0, r = 1;
  for (const x of t)
    x.value < s && (s = x.value), x.value > r && (r = x.value);
  const o = Math.max(
    Math.abs(s - 1),
    Math.abs(r - 1),
    0.01
  ), a = 0;
  g(this, Td, {
    minVal: 1 - o - a,
    maxVal: 1 + o + a,
    totalTime: i
  });
  const h = Math.max(0.05, Math.min(0.95, l(this, ds)));
  let c = "";
  for (let x = 0; x < t.length; x++) {
    const k = t[x].t / i * h, A = u(this, $, zr).call(this, k, t[x].value);
    c += (x === 0 ? "M" : "L") + A.x.toFixed(1) + "," + A.y.toFixed(1);
  }
  const d = u(this, $, zr).call(this, h, 1), f = u(this, $, zr).call(this, 1, 1);
  if (c += `L${d.x.toFixed(1)},${d.y.toFixed(1)} L${f.x.toFixed(1)},${f.y.toFixed(1)}`, l(this, _h).setAttribute("d", c), l(this, mr)) {
    const x = u(this, $, zr).call(this, 0, 1), k = u(this, $, zr).call(this, 1, 1);
    l(this, mr).setAttribute("x1", x.x), l(this, mr).setAttribute("y1", x.y), l(this, mr).setAttribute("x2", k.x), l(this, mr).setAttribute("y2", k.y);
  }
  const p = u(this, $, Lk).call(this, t), m = p.t / i * h, b = u(this, $, zr).call(this, m, p.value), v = l(this, po);
  l(this, Ve).setAttribute("x", b.x - v), l(this, Ve).setAttribute("y", b.y - v);
  const y = u(this, $, zr).call(this, h, 1);
  l(this, Ye).setAttribute("x", y.x - l(this, Fh) / 2), l(this, Ye).setAttribute("y", y.y - l(this, qh) / 2);
}, Lk = function(t) {
  let i = { t: 0, value: 1 }, s = !1;
  for (const r of t)
    r.value >= 0.99 && (s = !0), s && r.value > i.value && (i = { t: r.t, value: r.value });
  return i;
}, // --- Dropdown ---
Ea = function() {
  l(this, Ji) && (l(this, Ji).value = l(this, ki), u(this, $, Ik).call(this));
}, gn = function() {
  l(this, gr) && l(this, gr).setAttribute("value", this.value);
}, Mk = function(t) {
  const i = t.split(",").map((s) => Number.parseFloat(s.trim()));
  return i.length !== 4 || i.some((s) => !Number.isFinite(s)) || i[0] < 0 || i[0] > 1 || i[2] < 0 || i[2] > 1 ? null : i;
}, SO = function(t, i) {
  const s = u(this, $, Mk).call(this, t);
  if (!s) {
    i === "change" && u(this, $, gn).call(this);
    return;
  }
  const r = l(this, se);
  g(this, se, "bezier"), l(this, pe).x = s[0], l(this, pe).y = s[1], l(this, ge).x = s[2], l(this, ge).y = s[3], g(this, ki, u(this, $, Bo).call(this)), r !== l(this, se) ? u(this, $, jo).call(this) : (u(this, $, $s).call(this), u(this, $, Ea).call(this), i === "change" && u(this, $, gn).call(this)), u(this, $, Cs).call(this, i);
}, ou = function(t, i, s) {
  if (t)
    for (const r of t.querySelectorAll("option"))
      r.value === i && (r.innerHTML = `${s} ${i}`);
}, Ik = function() {
  var s;
  if (!l(this, Ji) || !u(this, $, su).call(this)) return;
  const t = Yi.curveIcon(
    l(this, pe).x,
    l(this, pe).y,
    l(this, ge).x,
    l(this, ge).y
  ), i = u(s = Yi, va, yO).call(s, l(this, ie));
  u(this, $, ou).call(this, l(this, Ji), "Custom bezier", t), u(this, $, ou).call(this, l(this, Ji), "Custom spring", i), u(this, $, ou).call(this, l(this, Ji).select, "Custom bezier", t), u(this, $, ou).call(this, l(this, Ji).select, "Custom spring", i);
}, kO = function(t) {
  u(this, $, $s).call(this), g(this, ki, u(this, $, Bo).call(this)), u(this, $, Ea).call(this), u(this, $, gn).call(this), u(this, $, Cs).call(this, t);
}, Rk = function(t, i) {
  const s = t.shiftKey ? 0.1 : 0.01, r = i === 1 ? l(this, pe) : l(this, ge);
  switch (t.key) {
    case "ArrowLeft":
      r.x -= s;
      break;
    case "ArrowRight":
      r.x += s;
      break;
    case "ArrowUp":
      r.y += s;
      break;
    case "ArrowDown":
      r.y -= s;
      break;
    case "Home":
      r.x = 0, r.y = 0;
      break;
    case "End":
      r.x = 1, r.y = 1;
      break;
    default:
      return !1;
  }
  return r.x = Math.max(0, Math.min(1, Math.round(r.x * 100) / 100)), r.y = Math.round(r.y * 100) / 100, u(this, $, kO).call(this, "input"), u(this, $, Cs).call(this, "change"), !0;
}, Dk = function(t, i) {
  const s = t.shiftKey ? 10 : 1;
  if (i === "bounce")
    switch (t.key) {
      case "ArrowUp":
        l(this, ie).damping = Math.max(1, Math.round(l(this, ie).damping - s));
        break;
      case "ArrowDown":
        l(this, ie).damping = Math.max(1, Math.round(l(this, ie).damping + s));
        break;
      case "Home":
        l(this, ie).damping = 1;
        break;
      case "End":
        l(this, ie).damping = 50;
        break;
      default:
        return !1;
    }
  else {
    const r = s * 2;
    switch (t.key) {
      case "ArrowLeft":
        g(this, ds, Math.max(0.05, l(this, ds) - r / 200)), l(this, ie).stiffness = Math.max(10, Math.round(l(this, ie).stiffness + r * 1.5));
        break;
      case "ArrowRight":
        g(this, ds, Math.min(0.95, l(this, ds) + r / 200)), l(this, ie).stiffness = Math.max(10, Math.round(l(this, ie).stiffness - r * 1.5));
        break;
      case "Home":
        g(this, ds, 0.05);
        break;
      case "End":
        g(this, ds, 0.95);
        break;
      default:
        return !1;
    }
  }
  return u(this, $, kO).call(this, "input"), u(this, $, Cs).call(this, "change"), !0;
}, lu = function(t, i) {
  const s = t?.querySelector("fig-handle");
  s && (s.addEventListener(
    "pointerdown",
    (r) => {
      r.preventDefault(), r.stopImmediatePropagation(), l(this, se) === "bezier" ? u(this, $, au).call(this, r, Number(i)) : u(this, $, hu).call(this, r, i);
    },
    { capture: !0 }
  ), s.addEventListener(
    "keydown",
    (r) => {
      !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(
        r.key
      ) || !(l(this, se) === "bezier" ? u(this, $, Rk).call(this, r, Number(i)) : u(this, $, Dk).call(this, r, i)) || (r.preventDefault(), r.stopImmediatePropagation());
    },
    { capture: !0 }
  ));
}, // --- Events ---
Cs = function(t) {
  this.dispatchEvent(
    new CustomEvent(t, {
      bubbles: !0,
      detail: {
        mode: l(this, se),
        value: this.value,
        cssValue: this.cssValue,
        preset: l(this, ki)
      }
    })
  );
}, Zk = function() {
  if (l(this, ei) && l(this, se) === "bezier") {
    u(this, $, lu).call(this, l(this, Ve), "1"), u(this, $, lu).call(this, l(this, Ye), "2"), l(this, Ve).addEventListener(
      "pointerdown",
      (i) => u(this, $, au).call(this, i, 1)
    ), l(this, Ye).addEventListener(
      "pointerdown",
      (i) => u(this, $, au).call(this, i, 2)
    );
    const t = this.querySelector(
      ".fig-easing-curve-svg-container"
    );
    t && t.addEventListener("pointerdown", (i) => {
      i.target?.closest?.(".fig-easing-curve-handle, fig-handle") || u(this, $, au).call(this, i, u(this, $, Xk).call(this, i));
    });
  } else if (l(this, ei)) {
    u(this, $, lu).call(this, l(this, Ve), "bounce"), u(this, $, lu).call(this, l(this, Ye), "duration"), l(this, Ve).addEventListener("pointerdown", (i) => {
      i.stopPropagation(), u(this, $, hu).call(this, i, "bounce");
    }), l(this, Ye).addEventListener("pointerdown", (i) => {
      i.stopPropagation(), u(this, $, hu).call(this, i, "duration");
    });
    const t = this.querySelector(
      ".fig-easing-curve-svg-container"
    );
    t && t.addEventListener("pointerdown", (i) => {
      i.target?.closest?.(".fig-easing-curve-handle, fig-handle") || u(this, $, hu).call(this, i, "duration");
    });
  }
  l(this, Ji) && l(this, Ji).addEventListener("change", (t) => {
    const i = t.detail, s = Yi.PRESETS.find((r) => r.name === i);
    s && (s.type === "bezier" ? (s.value && (l(this, pe).x = s.value[0], l(this, pe).y = s.value[1], l(this, ge).x = s.value[2], l(this, ge).y = s.value[3]), g(this, ki, i), l(this, se) !== "bezier" ? (g(this, se, "bezier"), u(this, $, jo).call(this)) : l(this, ei) && (u(this, $, $s).call(this), u(this, $, gn).call(this))) : s.type === "spring" && (s.spring && g(this, ie, { ...s.spring }), g(this, ki, i), l(this, se) !== "spring" ? (g(this, se, "spring"), u(this, $, jo).call(this)) : l(this, ei) && (u(this, $, $s).call(this), u(this, $, gn).call(this))), u(this, $, Cs).call(this, "input"), u(this, $, Cs).call(this, "change"));
  }), l(this, gr) && (l(this, gr).addEventListener("input", (t) => {
    t.stopPropagation();
    const i = t.detail ?? t.target?.value;
    typeof i == "string" && u(this, $, SO).call(this, i, "input");
  }), l(this, gr).addEventListener("change", (t) => {
    t.stopPropagation();
    const i = t.detail ?? t.target?.value;
    typeof i == "string" && u(this, $, SO).call(this, i, "change");
  }));
}, AO = function(t) {
  const i = l(this, ei).getScreenCTM();
  if (!i) return { x: 0, y: 0 };
  const s = i.inverse();
  return {
    x: s.a * t.clientX + s.c * t.clientY + s.e,
    y: s.b * t.clientX + s.d * t.clientY + s.f
  };
}, Xk = function(t) {
  return u(this, $, AO).call(this, t).x <= l(this, fs) / 2 ? 1 : 2;
}, au = function(t, i) {
  t.preventDefault(), g(this, Ki, i), u(this, $, wO).call(this);
  const s = (o) => {
    if (!l(this, Ki)) return;
    const a = u(this, $, AO).call(this, o), h = u(this, $, Pk).call(this, a.x, a.y);
    h.x = Math.round(h.x * 100) / 100, h.y = Math.round(h.y * 100) / 100, h.x = Math.max(0, Math.min(1, h.x)), l(this, Ki) === 1 ? (l(this, pe).x = h.x, l(this, pe).y = h.y) : (l(this, ge).x = h.x, l(this, ge).y = h.y), u(this, $, $s).call(this), g(this, ki, u(this, $, Bo).call(this)), u(this, $, Ea).call(this), u(this, $, gn).call(this), u(this, $, Cs).call(this, "input");
  }, r = () => {
    g(this, Ki, null), u(this, $, wO).call(this), document.removeEventListener("pointermove", s), document.removeEventListener("pointerup", r), u(this, $, Cs).call(this, "change");
  };
  document.addEventListener("pointermove", s), document.addEventListener("pointerup", r);
}, hu = function(t, i) {
  t.preventDefault(), g(this, Ki, i);
  const s = l(this, ie).damping, r = l(this, ie).stiffness, o = l(this, ds), a = t.clientY, h = t.clientX, c = (f) => {
    if (l(this, Ki)) {
      if (i === "bounce") {
        const p = f.clientY - a;
        l(this, ie).damping = Math.max(
          1,
          Math.round(s + p * 0.15)
        );
      } else {
        const p = f.clientX - h;
        g(this, ds, Math.max(
          0.05,
          Math.min(0.95, o + p / 200)
        )), l(this, ie).stiffness = Math.max(
          10,
          Math.round(r - p * 1.5)
        );
      }
      u(this, $, $s).call(this), g(this, ki, u(this, $, Bo).call(this)), u(this, $, Ea).call(this), u(this, $, gn).call(this), u(this, $, Cs).call(this, "input");
    }
  }, d = () => {
    g(this, Ki, null), document.removeEventListener("pointermove", c), document.removeEventListener("pointerup", d), u(this, $, Cs).call(this, "change");
  };
  document.addEventListener("pointermove", c), document.addEventListener("pointerup", d);
}, O(Yi, va), zt(Yi, "PRESETS", [
  { group: null, name: "Linear", type: "bezier", value: [0, 0, 1, 1] },
  {
    group: "Bezier",
    name: "Ease in",
    type: "bezier",
    value: [0.42, 0, 1, 1]
  },
  {
    group: "Bezier",
    name: "Ease out",
    type: "bezier",
    value: [0, 0, 0.58, 1]
  },
  {
    group: "Bezier",
    name: "Ease in and out",
    type: "bezier",
    value: [0.42, 0, 0.58, 1]
  },
  {
    group: "Bezier",
    name: "Ease in back",
    type: "bezier",
    value: [0.6, -0.28, 0.735, 0.045]
  },
  {
    group: "Bezier",
    name: "Ease out back",
    type: "bezier",
    value: [0.175, 0.885, 0.32, 1.275]
  },
  {
    group: "Bezier",
    name: "Ease in and out back",
    type: "bezier",
    value: [0.68, -0.55, 0.265, 1.55]
  },
  { group: "Bezier", name: "Custom bezier", type: "bezier", value: null },
  {
    group: "Spring",
    name: "Gentle",
    type: "spring",
    spring: { stiffness: 120, damping: 14, mass: 1 }
  },
  {
    group: "Spring",
    name: "Quick",
    type: "spring",
    spring: { stiffness: 380, damping: 20, mass: 1 }
  },
  {
    group: "Spring",
    name: "Bouncy",
    type: "spring",
    spring: { stiffness: 250, damping: 8, mass: 1 }
  },
  {
    group: "Spring",
    name: "Slow",
    type: "spring",
    spring: { stiffness: 60, damping: 11, mass: 1 }
  },
  { group: "Spring", name: "Custom spring", type: "spring", spring: null }
]);
let bO = Yi;
customElements.define("fig-easing-curve", bO);
var ts, es, Fs, Kl, vr, Nh, qs, Ze, go, Jl, _g, ta, mo, Bh, jh, bt, zk, $O, CO, PO, QO, TO, EO, LO, MO, IO, La, pp, RO, DO, ZO, _k;
class vQ extends HTMLElement {
  constructor() {
    super(...arguments);
    O(this, bt);
    O(this, ts, 0);
    O(this, es, 0);
    O(this, Fs, 0);
    O(this, Kl, 1);
    O(this, vr, !1);
    O(this, Nh, !1);
    O(this, qs, null);
    O(this, Ze, null);
    O(this, go, null);
    O(this, Jl, null);
    O(this, _g, (t) => u(this, bt, _k).call(this, t));
    O(this, ta, null);
    O(this, mo, []);
    O(this, Bh, {});
    O(this, jh, {});
  }
  static get observedAttributes() {
    return [
      "value",
      "precision",
      "aspect-ratio",
      "fields",
      "perspective",
      "perspective-origin",
      "transform-origin",
      "selected",
      "drag"
    ];
  }
  connectedCallback() {
    g(this, Kl, parseInt(this.getAttribute("precision") || "1")), bs(this, "--aspect-ratio", this.getAttribute("aspect-ratio")), bs(this, "--perspective", this.getAttribute("perspective")), bs(
      this,
      "--perspective-origin",
      this.getAttribute("perspective-origin")
    ), u(this, bt, CO).call(this, this.getAttribute("transform-origin")), u(this, bt, TO).call(this, this.getAttribute("fields"));
    const t = this.getAttribute("value");
    t && u(this, bt, EO).call(this, t), this.querySelector(".fig-3d-rotate-container") ? u(this, bt, zk).call(this) : u(this, bt, LO).call(this), u(this, bt, QO).call(this, this.getAttribute("selected")), u(this, bt, PO).call(this);
  }
  disconnectedCallback() {
    g(this, vr, !1), u(this, bt, $O).call(this);
  }
  attributeChangedCallback(t, i, s) {
    if (t === "aspect-ratio") {
      bs(this, "--aspect-ratio", s);
      return;
    }
    if (t === "perspective") {
      bs(this, "--perspective", s);
      return;
    }
    if (t === "perspective-origin") {
      bs(this, "--perspective-origin", s);
      return;
    }
    if (t === "transform-origin") {
      u(this, bt, CO).call(this, s);
      return;
    }
    if (t === "selected") {
      u(this, bt, QO).call(this, s);
      return;
    }
    if (t === "drag") {
      u(this, bt, PO).call(this);
      return;
    }
    if (t === "fields") {
      u(this, bt, TO).call(this, s), l(this, qs) && u(this, bt, LO).call(this);
      return;
    }
    if (l(this, qs)) {
      if (t === "value" && s) {
        if (l(this, vr)) return;
        u(this, bt, EO).call(this, s), u(this, bt, La).call(this), u(this, bt, IO).call(this);
      }
      t === "precision" && g(this, Kl, parseInt(s || "1"));
    }
  }
  get value() {
    const t = l(this, Kl);
    return `rotateX(${l(this, ts).toFixed(t)}deg) rotateY(${l(this, es).toFixed(t)}deg) rotateZ(${l(this, Fs).toFixed(t)}deg)`;
  }
  set value(t) {
    this.setAttribute("value", t);
  }
  get rotateX() {
    return l(this, ts);
  }
  get rotateY() {
    return l(this, es);
  }
  get rotateZ() {
    return l(this, Fs);
  }
}
ts = new WeakMap(), es = new WeakMap(), Fs = new WeakMap(), Kl = new WeakMap(), vr = new WeakMap(), Nh = new WeakMap(), qs = new WeakMap(), Ze = new WeakMap(), go = new WeakMap(), Jl = new WeakMap(), _g = new WeakMap(), ta = new WeakMap(), mo = new WeakMap(), Bh = new WeakMap(), jh = new WeakMap(), bt = new WeakSet(), zk = function() {
  g(this, Ze, this.querySelector(".fig-3d-rotate-container")), g(this, qs, this.querySelector(".fig-3d-rotate-cube")), u(this, bt, MO).call(this), u(this, bt, La).call(this), u(this, bt, DO).call(this);
}, $O = function() {
  l(this, ta)?.abort(), g(this, ta, null), l(this, go) && (window.removeEventListener("keydown", l(this, go)), window.removeEventListener("keyup", l(this, Jl)), g(this, go, null), g(this, Jl, null));
}, CO = function(t) {
  if (!t || !t.trim()) {
    this.style.removeProperty("--transform-origin");
    return;
  }
  const i = t.trim().split(/\s+/);
  i.length === 2 ? this.style.setProperty(
    "--transform-origin",
    `${i[0]} ${i[1]} -50cqi`
  ) : this.style.setProperty("--transform-origin", t.trim());
}, PO = function() {
  l(this, Ze) && (l(this, Ze).style.cursor = l(this, bt, ZO) ? "" : "default");
}, QO = function(t) {
  if (!l(this, qs)) return;
  const i = l(this, qs).querySelectorAll(".fig-3d-rotate-face"), s = t ? t.trim().toLowerCase() : "";
  for (const r of i)
    r.classList.toggle(
      "selected",
      s !== "" && r.classList.contains(s)
    );
}, TO = function(t) {
  if (!t || !t.trim()) {
    g(this, mo, []);
    return;
  }
  const i = ["rotateX", "rotateY", "rotateZ"];
  g(this, mo, t.split(",").map((s) => s.trim()).filter((s) => i.includes(s)));
}, EO = function(t) {
  const i = t.match(/rotateX\(\s*(-?[\d.]+)\s*deg\s*\)/), s = t.match(/rotateY\(\s*(-?[\d.]+)\s*deg\s*\)/), r = t.match(/rotateZ\(\s*(-?[\d.]+)\s*deg\s*\)/);
  i && g(this, ts, parseFloat(i[1])), s && g(this, es, parseFloat(s[1])), r && g(this, Fs, parseFloat(r[1]));
}, LO = function() {
  const t = { rotateX: "X", rotateY: "Y", rotateZ: "Z" }, i = {
    rotateX: l(this, ts),
    rotateY: l(this, es),
    rotateZ: l(this, Fs)
  }, s = l(this, mo).map(
    (r) => `<fig-input-number
            name="${r}"
            step="1"
            precision="1"
            value="${i[r]}"
            units="°">
            <span slot="prepend">${t[r]}</span>
          </fig-input-number>`
  ).join("");
  this.innerHTML = `<div class="fig-3d-rotate-container" tabindex="0">
      <div class="fig-3d-rotate-scene">
        <div class="fig-3d-rotate-cube">
          <div class="fig-3d-rotate-face front"></div>
          <div class="fig-3d-rotate-face back"></div>
          <div class="fig-3d-rotate-face right"></div>
          <div class="fig-3d-rotate-face left"></div>
          <div class="fig-3d-rotate-face top"></div>
          <div class="fig-3d-rotate-face bottom"></div>
        </div>
      </div>
    </div>${s}`, g(this, Ze, this.querySelector(".fig-3d-rotate-container")), g(this, qs, this.querySelector(".fig-3d-rotate-cube")), u(this, bt, MO).call(this), u(this, bt, La).call(this), u(this, bt, DO).call(this);
}, MO = function() {
  g(this, Bh, {});
  for (const t of l(this, mo)) {
    const i = this.querySelector(`fig-input-number[name="${t}"]`);
    if (!i) continue;
    l(this, Bh)[t] = i, l(this, jh)[t] || (l(this, jh)[t] = (r) => {
      r.stopPropagation();
      const o = parseFloat(r.target.value);
      isNaN(o) || (t === "rotateX" ? g(this, ts, o) : t === "rotateY" ? g(this, es, o) : t === "rotateZ" && g(this, Fs, o), u(this, bt, La).call(this), u(this, bt, pp).call(this, r.type));
    });
    const s = l(this, jh)[t];
    i.removeEventListener("input", s), i.removeEventListener("change", s), i.addEventListener("input", s), i.addEventListener("change", s);
  }
}, IO = function() {
  const t = {
    rotateX: l(this, ts),
    rotateY: l(this, es),
    rotateZ: l(this, Fs)
  };
  for (const i of l(this, mo)) {
    const s = l(this, Bh)[i];
    s && s.setAttribute("value", t[i].toFixed(l(this, Kl)));
  }
}, La = function() {
  l(this, qs) && (l(this, qs).style.transform = `rotateX(${l(this, ts)}deg) rotateY(${l(this, es)}deg) rotateZ(${l(this, Fs)}deg)`);
}, pp = function(t) {
  this.dispatchEvent(
    new CustomEvent(t, {
      bubbles: !0,
      detail: {
        value: this.value,
        rotateX: l(this, ts),
        rotateY: l(this, es),
        rotateZ: l(this, Fs)
      }
    })
  );
}, RO = function(t) {
  return l(this, Nh) ? Math.round(t / 15) * 15 : t;
}, DO = function() {
  u(this, bt, $O).call(this), l(this, Ze) && (g(this, ta, new AbortController()), l(this, Ze).addEventListener("pointerdown", l(this, _g), {
    signal: l(this, ta).signal
  }), g(this, go, (t) => {
    t.key === "Shift" && g(this, Nh, !0);
  }), g(this, Jl, (t) => {
    t.key === "Shift" && g(this, Nh, !1);
  }), window.addEventListener("keydown", l(this, go)), window.addEventListener("keyup", l(this, Jl)));
}, ZO = function() {
  const t = this.getAttribute("drag");
  return t === null || t.toLowerCase() !== "false";
}, _k = function(t) {
  if (!l(this, bt, ZO)) return;
  t.preventDefault(), g(this, vr, !0), l(this, Ze).classList.add("dragging"), l(this, Ze).setPointerCapture(t.pointerId);
  const i = t.clientX, s = t.clientY, r = l(this, ts), o = l(this, es), a = (c) => {
    if (!l(this, vr)) return;
    if (c.buttons === 0) {
      h();
      return;
    }
    const d = c.clientX - i, f = c.clientY - s;
    g(this, es, u(this, bt, RO).call(this, o + d * 0.5)), g(this, ts, u(this, bt, RO).call(this, r - f * 0.5)), u(this, bt, La).call(this), u(this, bt, IO).call(this), this.setAttribute("value", this.value), u(this, bt, pp).call(this, "input");
  }, h = () => {
    l(this, vr) && (this.setAttribute("value", this.value), g(this, vr, !1), l(this, Ze).classList.remove("dragging"), l(this, Ze).removeEventListener("pointermove", a), l(this, Ze).removeEventListener("pointerup", h), l(this, Ze).removeEventListener("pointercancel", h), l(this, Ze).removeEventListener("lostpointercapture", h), u(this, bt, pp).call(this, "change"));
  };
  l(this, Ze).addEventListener("pointermove", a), l(this, Ze).addEventListener("pointerup", h), l(this, Ze).addEventListener("pointercancel", h), l(this, Ze).addEventListener("lostpointercapture", h);
};
customElements.define("fig-3d-rotate", vQ);
var $e, Ce, En, Ht, ea, ii, bo, Oo, Ln, Vh, ia, vo, ps, X, Fk, cu, qk, gp, mp, bp, Nk, zO, _O, Ma, uu, Ia, du, fu, FO, pu, qO, Vo, Bk, NO, BO, jk, Vk, jO, Yk, sa, VO, YO;
const Fg = class Fg extends HTMLElement {
  constructor() {
    super(...arguments);
    O(this, X);
    O(this, $e, 50);
    O(this, Ce, 50);
    O(this, En, 0);
    O(this, Ht, null);
    O(this, ea, []);
    O(this, ii, null);
    O(this, bo, null);
    O(this, Oo, null);
    O(this, Ln, !1);
    O(this, Vh, !1);
    O(this, ia, null);
    O(this, vo, null);
    O(this, ps, null);
    O(this, sa, null);
  }
  static get observedAttributes() {
    return ["value", "precision", "aspect-ratio", "drag", "fields"];
  }
  connectedCallback() {
    g(this, En, parseInt(this.getAttribute("precision") || "0")), bs(this, "--aspect-ratio", this.getAttribute("aspect-ratio")), u(this, X, zO).call(this, this.getAttribute("value")), this.querySelector(".fig-origin-grid-surface") ? u(this, X, Fk).call(this) : u(this, X, _O).call(this), u(this, X, gp).call(this), u(this, X, uu).call(this);
  }
  disconnectedCallback() {
    g(this, Ln, !1), u(this, X, jO).call(this), u(this, X, VO).call(this);
  }
  get value() {
    const t = l(this, En);
    return `${l(this, $e).toFixed(t)}% ${l(this, Ce).toFixed(t)}%`;
  }
  set value(t) {
    this.setAttribute("value", t);
  }
  attributeChangedCallback(t, i, s) {
    if (t === "aspect-ratio") {
      bs(this, "--aspect-ratio", s);
      return;
    }
    if (t === "drag") {
      u(this, X, gp).call(this);
      return;
    }
    if (t === "fields") {
      u(this, X, _O).call(this), u(this, X, gp).call(this), u(this, X, uu).call(this);
      return;
    }
    if (t === "precision") {
      g(this, En, parseInt(s || "0")), u(this, X, Ma).call(this), u(this, X, uu).call(this);
      return;
    }
    if (t === "value") {
      if (l(this, Vh) || l(this, Ln)) return;
      u(this, X, zO).call(this, s), u(this, X, du).call(this), u(this, X, fu).call(this), u(this, X, Ma).call(this);
    }
  }
};
$e = new WeakMap(), Ce = new WeakMap(), En = new WeakMap(), Ht = new WeakMap(), ea = new WeakMap(), ii = new WeakMap(), bo = new WeakMap(), Oo = new WeakMap(), Ln = new WeakMap(), Vh = new WeakMap(), ia = new WeakMap(), vo = new WeakMap(), ps = new WeakMap(), X = new WeakSet(), Fk = function() {
  g(this, Ht, this.querySelector(".origin-grid")), g(this, ea, Array.from(this.querySelectorAll(".origin-grid-cell"))), g(this, ii, this.querySelector("fig-handle")), g(this, bo, this.querySelector('fig-input-number[name="x"]')), g(this, Oo, this.querySelector('fig-input-number[name="y"]')), u(this, X, du).call(this), u(this, X, fu).call(this), u(this, X, Ma).call(this), u(this, X, YO).call(this);
}, cu = function() {
  const t = this.getAttribute("drag");
  return t === null || t.toLowerCase() !== "false";
}, qk = function() {
  const t = this.getAttribute("fields");
  return t === null ? !1 : t.toLowerCase() !== "false";
}, gp = function() {
  l(this, Ht) && l(this, Ht).classList.toggle("drag-disabled", !l(this, X, cu));
}, mp = function(t) {
  return Math.max(0, Math.min(100, t));
}, bp = function(t, i) {
  const s = (t || "").trim().toLowerCase();
  if (!s) return i === "x" ? l(this, $e) : l(this, Ce);
  const r = i === "x" ? { left: 0, center: 50, right: 100 } : { top: 0, center: 50, bottom: 100 };
  if (s in r) return r[s];
  const o = Number.parseFloat(s.replace("%", ""));
  return Number.isFinite(o) ? o : i === "x" ? l(this, $e) : l(this, Ce);
}, Nk = function(t) {
  const i = t.trim().replace(/,/g, " ").split(/\s+/).filter(Boolean);
  if (!(i.length < 1)) {
    if (i.length === 1) {
      const s = u(this, X, bp).call(this, i[0], "x");
      g(this, $e, s), g(this, Ce, s);
      return;
    }
    g(this, $e, u(this, X, bp).call(this, i[0], "x")), g(this, Ce, u(this, X, bp).call(this, i[1], "y"));
  }
}, zO = function(t) {
  const i = typeof t == "string" ? t.trim() : "";
  if (!i) {
    g(this, $e, 50), g(this, Ce, 50);
    return;
  }
  u(this, X, Nk).call(this, i);
}, _O = function() {
  const t = Array.from({ length: 9 }, (o, a) => {
    const h = a % 3, c = Math.floor(a / 3);
    return `<span class="origin-grid-cell" data-col="${h}" data-row="${c}">
        <span class="origin-grid-dot"></span>
      </span>`;
  }).join(""), i = l(this, $e).toFixed(l(this, En)), s = l(this, Ce).toFixed(l(this, En)), r = l(this, X, qk) ? `<div class="origin-values">
      <fig-input-number name="x" value="${i}" step="1" units="%"><span slot="prepend">X</span></fig-input-number>
      <fig-input-number name="y" value="${s}" step="1" units="%"><span slot="prepend">Y</span></fig-input-number>
    </div>` : "";
  this.innerHTML = `<div class="fig-origin-grid-surface">
      <div class="origin-grid" aria-label="Transform origin grid">
        <div class="origin-grid-cells">${t}</div>
        <fig-handle></fig-handle>
      </div>
    </div>
    ${r}`, g(this, Ht, this.querySelector(".origin-grid")), g(this, ea, Array.from(this.querySelectorAll(".origin-grid-cell"))), g(this, ii, this.querySelector("fig-handle")), g(this, bo, this.querySelector('fig-input-number[name="x"]')), g(this, Oo, this.querySelector('fig-input-number[name="y"]')), u(this, X, du).call(this), u(this, X, fu).call(this), u(this, X, Ma).call(this), u(this, X, YO).call(this);
}, Ma = function() {
  const t = l(this, $e).toFixed(l(this, En)), i = l(this, Ce).toFixed(l(this, En));
  l(this, bo) && l(this, bo).setAttribute("value", t), l(this, Oo) && l(this, Oo).setAttribute("value", i);
}, uu = function() {
  const t = this.value;
  this.getAttribute("value") !== t && (g(this, Vh, !0), this.setAttribute("value", t), g(this, Vh, !1));
}, Ia = function(t) {
  this.dispatchEvent(
    new CustomEvent(t, {
      bubbles: !0,
      detail: {
        value: this.value,
        x: l(this, $e),
        y: l(this, Ce)
      }
    })
  );
}, du = function() {
  if (!l(this, ii)) return;
  const t = (i) => 16.6667 + u(this, X, mp).call(this, i) / 100 * 66.6667;
  l(this, ii).style.left = `${t(l(this, $e))}%`, l(this, ii).style.top = `${t(l(this, Ce))}%`;
}, fu = function() {
  if (!l(this, ii)) return;
  const t = l(this, $e) < 0 || l(this, $e) > 100, i = l(this, Ce) < 0 || l(this, Ce) > 100, s = l(this, $e) < 0, r = l(this, $e) > 100, o = l(this, Ce) < 0, a = l(this, Ce) > 100;
  l(this, ii).classList.toggle("beyond-bounds-x", t), l(this, ii).classList.toggle("beyond-bounds-y", i), l(this, ii).classList.toggle("overflow-left", s), l(this, ii).classList.toggle("overflow-right", r), l(this, ii).classList.toggle("overflow-up", o), l(this, ii).classList.toggle("overflow-down", a);
}, FO = function(t, i) {
  if (!l(this, Ht)) return null;
  const s = l(this, Ht).getBoundingClientRect(), r = (t - s.left) / Math.max(s.width, 1), o = (i - s.top) / Math.max(s.height, 1);
  if (r < 0 || r > 1 || o < 0 || o > 1) return null;
  const a = Math.max(0, Math.min(2, Math.floor(r * 3))), h = Math.max(0, Math.min(2, Math.floor(o * 3)));
  return l(this, ea).find(
    (c) => Number(c.getAttribute("data-col")) === a && Number(c.getAttribute("data-row")) === h
  );
}, pu = function() {
  for (const t of l(this, ea))
    t.classList.remove("is-hovered");
}, qO = function(t) {
  u(this, X, pu).call(this), t && t.classList.add("is-hovered");
}, Vo = function(t, i, s) {
  const r = Number(t), o = Number(i);
  !Number.isFinite(r) || !Number.isFinite(o) || r === l(this, $e) && o === l(this, Ce) && s === "input" || (g(this, $e, r), g(this, Ce, o), u(this, X, du).call(this), u(this, X, fu).call(this), u(this, X, Ma).call(this), u(this, X, uu).call(this), u(this, X, Ia).call(this, s));
}, Bk = function(t, i) {
  if (!l(this, Ht)) return { x: l(this, $e), y: l(this, Ce) };
  const s = l(this, Ht).getBoundingClientRect(), r = s.width / 6, o = s.height / 6, a = Math.max(1, s.width - r * 2), h = Math.max(1, s.height - o * 2), c = (t - (s.left + r)) / a, d = (i - (s.top + o)) / h;
  return {
    x: c * 100,
    y: d * 100
  };
}, NO = function(t, i) {
  if (!l(this, Ht)) return { x: 50, y: 50 };
  const s = l(this, Ht).getBoundingClientRect(), r = (t - s.left) / Math.max(s.width, 1) * 3, o = (i - s.top) / Math.max(s.height, 1) * 3, a = Math.max(0, Math.min(2, Math.floor(r))), h = Math.max(0, Math.min(2, Math.floor(o)));
  return {
    x: a * 50,
    y: h * 50
  };
}, BO = function(t) {
  let s = t, r = 1 / 0;
  for (const o of Fg.SNAP_POINTS) {
    const a = Math.abs(t - o);
    a < r && (r = a, s = o);
  }
  return r <= 2.5 ? s : t;
}, jk = function(t, i) {
  return i ? {
    x: u(this, X, BO).call(this, t.x),
    y: u(this, X, BO).call(this, t.y)
  } : t;
}, Vk = function(t) {
  if (!l(this, X, cu)) return !1;
  const i = t.shiftKey ? 10 : 1;
  let s = l(this, $e), r = l(this, Ce);
  switch (t.key) {
    case "ArrowLeft":
      s -= i;
      break;
    case "ArrowRight":
      s += i;
      break;
    case "ArrowUp":
      r -= i;
      break;
    case "ArrowDown":
      r += i;
      break;
    case "Home":
      s = 0, r = 0;
      break;
    case "End":
      s = 100, r = 100;
      break;
    default:
      return !1;
  }
  return u(this, X, Vo).call(this, u(this, X, mp).call(this, s), u(this, X, mp).call(this, r), "input"), u(this, X, Ia).call(this, "change"), !0;
}, jO = function() {
  !l(this, Ht) || !l(this, vo) || !l(this, ps) || (l(this, Ht).removeEventListener("pointermove", l(this, vo)), l(this, Ht).removeEventListener("pointerup", l(this, ps)), l(this, Ht).removeEventListener(
    "pointercancel",
    l(this, ps)
  ), l(this, Ht).removeEventListener(
    "lostpointercapture",
    l(this, ps)
  ), g(this, vo, null), g(this, ps, null));
}, Yk = function(t) {
  if (!l(this, Ht) || !l(this, X, cu)) return;
  t.preventDefault(), g(this, Ln, !0), g(this, ia, t.pointerId);
  const i = t.clientX, s = t.clientY, r = 3;
  let o = !1;
  l(this, Ht).setPointerCapture(t.pointerId), g(this, vo, (a) => {
    if (!l(this, Ln) || a.pointerId !== l(this, ia))
      return;
    const h = a.clientX - i, c = a.clientY - s, d = Math.hypot(h, c);
    if (!o && d < r) return;
    o || (o = !0, l(this, Ht).classList.add("is-dragging"), u(this, X, pu).call(this));
    const f = u(this, X, jk).call(this, u(this, X, Bk).call(this, a.clientX, a.clientY), a.shiftKey);
    u(this, X, Vo).call(this, f.x, f.y, "input");
  }), g(this, ps, (a) => {
    if (!(!l(this, Ln) || a.pointerId !== l(this, ia))) {
      if (g(this, Ln, !1), g(this, ia, null), l(this, Ht).classList.remove("is-dragging"), u(this, X, pu).call(this), u(this, X, jO).call(this), !o) {
        const h = u(this, X, NO).call(this, i, s);
        u(this, X, Vo).call(this, h.x, h.y, "input");
      }
      u(this, X, Ia).call(this, "change");
    }
  }), l(this, Ht).addEventListener("pointermove", l(this, vo)), l(this, Ht).addEventListener("pointerup", l(this, ps)), l(this, Ht).addEventListener("pointercancel", l(this, ps)), l(this, Ht).addEventListener(
    "lostpointercapture",
    l(this, ps)
  );
}, sa = new WeakMap(), VO = function() {
  l(this, sa)?.abort(), g(this, sa, null);
}, YO = function() {
  if (u(this, X, VO).call(this), !l(this, Ht) || !l(this, ii)) return;
  g(this, sa, new AbortController());
  const { signal: t } = l(this, sa);
  l(this, Ht).addEventListener(
    "pointerdown",
    (s) => {
      const r = u(this, X, FO).call(this, s.clientX, s.clientY);
      if (u(this, X, qO).call(this, r), l(this, X, cu)) {
        u(this, X, Yk).call(this, s);
        return;
      }
      const o = u(this, X, NO).call(this, s.clientX, s.clientY);
      u(this, X, Vo).call(this, o.x, o.y, "input"), u(this, X, Ia).call(this, "change");
    },
    { signal: t }
  ), l(this, Ht).addEventListener(
    "pointermove",
    (s) => {
      if (l(this, Ln)) return;
      const r = u(this, X, FO).call(this, s.clientX, s.clientY);
      u(this, X, qO).call(this, r);
    },
    { signal: t }
  ), l(this, Ht).addEventListener(
    "pointerleave",
    () => {
      u(this, X, pu).call(this);
    },
    { signal: t }
  ), l(this, ii).addEventListener(
    "keydown",
    (s) => {
      u(this, X, Vk).call(this, s) && (s.preventDefault(), s.stopPropagation());
    },
    { signal: t }
  );
  const i = (s, r) => {
    if (!s) return;
    const o = (a) => {
      const h = Number.parseFloat(a.target.value);
      Number.isFinite(h) && (r === "x" ? u(this, X, Vo).call(this, h, l(this, Ce), "input") : u(this, X, Vo).call(this, l(this, $e), h, "input"));
    };
    s.addEventListener("input", o, { signal: t }), s.addEventListener("change", o, { signal: t }), s.addEventListener(
      "focusout",
      () => {
        u(this, X, Ia).call(this, "change");
      },
      { signal: t }
    );
  };
  i(l(this, bo), "x"), i(l(this, Oo), "y");
}, zt(Fg, "SNAP_POINTS", [0, 16.6667, 33.3333, 50, 66.6667, 83.3333, 100]);
let XO = Fg;
customElements.define("fig-origin-grid", XO);
var Yh, Wh, Gh, Uh, yo, xo, Hh, Kh, Jh, Ed, tc, F, Wk, Gk, gu, Op, Uk, Hk, mu, vp, Kk, Jk, WO, GO, tA, eA, iA, Ra, bu, Ps, UO, Un, Ou, sA;
class yQ extends HTMLElement {
  constructor() {
    super();
    O(this, F);
    O(this, Yh, null);
    O(this, Wh, null);
    O(this, Gh, null);
    O(this, Uh, null);
    O(this, yo, null);
    O(this, xo, null);
    O(this, Hh, null);
    O(this, Kh, null);
    O(this, Jh, !1);
    O(this, Ed, { x: 0.5, y: 0.5 });
    O(this, tc, !1);
    this.position = { x: 0.5, y: 0.5 }, this.isDragging = !1, this.plane = null, this.cursor = null, this.xInput = null, this.yInput = null, this.coordinates = "screen", g(this, Yh, (t) => u(this, F, tA).call(this, t)), g(this, Wh, () => {
      this.isDragging = !0, this.plane?.classList.add("dragging");
    }), g(this, Gh, (t) => u(this, F, eA).call(this, t)), g(this, Uh, () => u(this, F, iA).call(this)), g(this, yo, (t) => u(this, F, Kk).call(this, t)), g(this, xo, (t) => u(this, F, Jk).call(this, t)), g(this, Hh, () => u(this, F, WO).call(this)), g(this, Kh, () => u(this, F, WO).call(this));
  }
  connectedCallback() {
    tn(this, () => {
      if (this.precision = this.getAttribute("precision") || 3, this.precision = parseInt(this.precision), this.transform = this.getAttribute("transform") || 1, this.transform = Number(this.transform), this.coordinates = this.getAttribute("coordinates") || "screen", bs(this, "--aspect-ratio", this.getAttribute("aspect-ratio")), this.hasAttribute("value") || this.setAttribute("value", "50% 50%"), this.querySelector(".fig-input-joystick-plane")) {
        u(this, F, Wk).call(this);
        return;
      }
      u(this, F, Op).call(this), u(this, F, mu).call(this), u(this, F, Ps).call(this), u(this, F, Un).call(this), u(this, F, Ou).call(this), g(this, tc, !0);
    });
  }
  disconnectedCallback() {
    u(this, F, vp).call(this);
  }
  focus() {
    this.cursor?.focus();
  }
  static get observedAttributes() {
    return [
      "value",
      "precision",
      "transform",
      "fields",
      "coordinates",
      "aspect-ratio",
      "axis-labels"
    ];
  }
  get value() {
    return `${Math.round(this.position.x * 100)}% ${Math.round(this.position.y * 100)}%`;
  }
  set value(t) {
    const i = t == null ? "" : String(t).trim();
    if (!i)
      this.position = { x: 0.5, y: 0.5 };
    else {
      const s = i.split(/[\s,]+/).filter(Boolean), r = (h) => {
        if (!h) return 0.5;
        const c = h.includes("%"), d = Number.parseFloat(h.replace(/%/g, "").trim());
        if (!Number.isFinite(d)) return 0.5;
        const f = c || Math.abs(d) > 1 ? d / 100 : d;
        return Math.max(0, Math.min(1, f));
      }, o = r(s[0]), a = r(s[1] ?? s[0]);
      this.position = { x: o, y: a };
    }
    l(this, tc) && (u(this, F, Ps).call(this), u(this, F, Ou).call(this));
  }
  attributeChangedCallback(t, i, s) {
    if (t === "aspect-ratio") {
      bs(this, "--aspect-ratio", s);
      return;
    }
    if (t === "value") {
      if (l(this, Jh) || this.isDragging) return;
      this.value = s;
    }
    t === "precision" && (this.precision = parseInt(s)), t === "transform" && (this.transform = Number(s)), t === "fields" && s !== i && (u(this, F, vp).call(this), u(this, F, Op).call(this), u(this, F, mu).call(this), u(this, F, Ps).call(this)), t === "axis-labels" && s !== i && (u(this, F, vp).call(this), u(this, F, Op).call(this), u(this, F, mu).call(this), u(this, F, Ps).call(this)), t === "coordinates" && (this.coordinates = s || "screen", u(this, F, Ps).call(this));
  }
}
Yh = new WeakMap(), Wh = new WeakMap(), Gh = new WeakMap(), Uh = new WeakMap(), yo = new WeakMap(), xo = new WeakMap(), Hh = new WeakMap(), Kh = new WeakMap(), Jh = new WeakMap(), Ed = new WeakMap(), tc = new WeakMap(), F = new WeakSet(), Wk = function() {
  u(this, F, mu).call(this), u(this, F, Ps).call(this), u(this, F, Un).call(this), u(this, F, Ou).call(this), g(this, tc, !0);
}, // Convert Y for display (CSS uses top-down, math uses bottom-up)
Gk = function(t) {
  return this.coordinates === "math" ? 1 - t : t;
}, gu = function() {
  const t = this.getAttribute("fields");
  return t === null ? !1 : t.toLowerCase() !== "false";
}, Op = function() {
  this.innerHTML = u(this, F, Hk).call(this);
}, Uk = function() {
  const t = (this.getAttribute("axis-labels") || "").trim();
  if (!t)
    return { left: "", right: "", top: "", bottom: "", leftNoRotate: !1 };
  const i = t.split(/[\s,]+/).filter(Boolean);
  if (i.length === 1)
    return {
      left: "",
      right: "",
      top: i[0],
      bottom: "",
      leftNoRotate: !1
    };
  if (i.length === 2) {
    const [s, r] = i;
    return { left: s, right: "", top: "", bottom: r, leftNoRotate: !0 };
  }
  if (i.length === 4) {
    const [s, r, o, a] = i;
    return { left: s, right: r, top: o, bottom: a, leftNoRotate: !1 };
  }
  return { left: "", right: "", top: "", bottom: "", leftNoRotate: !1 };
}, Hk = function() {
  const t = u(this, F, Uk).call(this);
  return `        
          <div class="fig-input-joystick-plane-container">
            ${[
    t.left ? `<label class="fig-joystick-axis-label left${t.leftNoRotate ? " no-rotate" : ""}" aria-hidden="true">${t.left}</label>` : "",
    t.right ? `<label class="fig-joystick-axis-label right" aria-hidden="true">${t.right}</label>` : "",
    t.top ? `<label class="fig-joystick-axis-label top" aria-hidden="true">${t.top}</label>` : "",
    t.bottom ? `<label class="fig-joystick-axis-label bottom" aria-hidden="true">${t.bottom}</label>` : ""
  ].join("")}
            <div class="fig-input-joystick-plane">
              <div class="fig-input-joystick-guides"></div>
              <fig-handle drag drag-surface=".fig-input-joystick-plane" drag-axes="x,y" drag-snapping="modifier"></fig-handle>
            </div>
            <fig-tooltip text="Reset">
              <fig-button variant="ghost" icon="true" class="fig-joystick-reset" aria-label="Reset to default">
                <fig-icon name="reset" size="small"></fig-icon>
              </fig-button>
            </fig-tooltip>
          </div>
          ${l(this, F, gu) ? `<div class="joystick-values">
                  <fig-input-number
                    name="x"
                    step="1"
                    value="${(this.position.x * 100).toFixed(this.precision)}"
                    min="0"
                    max="100"
                    units="%">
                    <span slot="prepend">X</span>
                  </fig-input-number>
                  <fig-input-number
                    name="y"
                    step="1"
                    min="0"
                    max="100"
                    value="${(this.position.y * 100).toFixed(this.precision)}"
                    units="%">
                    <span slot="prepend">Y</span>
                  </fig-input-number>
                </div>` : ""}
        `;
}, mu = function() {
  this.plane = this.querySelector(".fig-input-joystick-plane"), this.cursor = this.querySelector("fig-handle"), this.xInput = this.querySelector("fig-input-number[name='x']"), this.yInput = this.querySelector("fig-input-number[name='y']"), this.plane?.addEventListener("pointerdown", l(this, Yh)), this.cursor?.addEventListener("pointerdown", l(this, Wh)), this.cursor?.addEventListener("input", l(this, Gh)), this.cursor?.addEventListener("change", l(this, Uh));
  const t = this.querySelector(".fig-joystick-reset");
  t && t.addEventListener("click", () => u(this, F, sA).call(this)), l(this, F, gu) && this.xInput && this.yInput && (this.xInput.addEventListener("input", l(this, yo)), this.xInput.addEventListener("change", l(this, yo)), this.xInput.addEventListener("focusout", l(this, Hh)), this.yInput.addEventListener("input", l(this, xo)), this.yInput.addEventListener("change", l(this, xo)), this.yInput.addEventListener("focusout", l(this, Kh)));
}, vp = function() {
  this.plane?.removeEventListener("pointerdown", l(this, Yh)), this.cursor?.removeEventListener(
    "pointerdown",
    l(this, Wh)
  ), this.cursor?.removeEventListener("input", l(this, Gh)), this.cursor?.removeEventListener("change", l(this, Uh)), this.plane?.classList.remove("dragging"), this.isDragging = !1, l(this, F, gu) && this.xInput && this.yInput && (this.xInput.removeEventListener("input", l(this, yo)), this.xInput.removeEventListener("change", l(this, yo)), this.xInput.removeEventListener("focusout", l(this, Hh)), this.yInput.removeEventListener("input", l(this, xo)), this.yInput.removeEventListener("change", l(this, xo)), this.yInput.removeEventListener("focusout", l(this, Kh)));
}, Kk = function(t) {
  const i = Number.parseFloat(t.target.value);
  Number.isFinite(i) && (this.position.x = Math.max(0, Math.min(1, i / 100)), u(this, F, Ps).call(this), u(this, F, Un).call(this), u(this, F, Ra).call(this));
}, Jk = function(t) {
  const i = Number.parseFloat(t.target.value);
  Number.isFinite(i) && (this.position.y = Math.max(0, Math.min(1, i / 100)), u(this, F, Ps).call(this), u(this, F, Un).call(this), u(this, F, Ra).call(this));
}, WO = function() {
  u(this, F, Un).call(this), u(this, F, bu).call(this);
}, GO = function(t, i, { syncHandle: s = !0 } = {}) {
  const r = Math.max(0, Math.min(1, t)), o = Math.max(0, Math.min(1, i)), a = this.coordinates === "math" ? 1 - o : o;
  this.position = { x: r, y: a }, s && u(this, F, Ps).call(this), u(this, F, UO).call(this), u(this, F, Un).call(this);
}, tA = function(t) {
  if (!this.plane || !this.cursor || t.target?.closest?.(".fig-joystick-reset, fig-tooltip, fig-handle"))
    return;
  const i = this.plane.getBoundingClientRect(), s = i.width > 0 ? (t.clientX - i.left) / i.width : 0.5, r = i.height > 0 ? (t.clientY - i.top) / i.height : 0.5;
  this.cursor.value = `${Math.round(s * 100)}% ${Math.round(r * 100)}%`, u(this, F, GO).call(this, s, r, { syncHandle: !1 }), u(this, F, Ra).call(this), u(this, F, bu).call(this);
}, eA = function(t) {
  const i = t.detail ?? {};
  typeof i.px != "number" || typeof i.py != "number" || (u(this, F, GO).call(this, i.px, i.py, { syncHandle: !1 }), u(this, F, Ra).call(this));
}, iA = function() {
  this.isDragging = !1, this.plane?.classList.remove("dragging"), u(this, F, Un).call(this), u(this, F, bu).call(this);
}, Ra = function() {
  this.dispatchEvent(
    new CustomEvent("input", {
      bubbles: !0,
      cancelable: !0,
      detail: { value: this.value, x: this.position.x, y: this.position.y }
    })
  );
}, bu = function() {
  this.dispatchEvent(
    new CustomEvent("change", {
      bubbles: !0,
      cancelable: !0,
      detail: { value: this.value, x: this.position.x, y: this.position.y }
    })
  );
}, Ps = function() {
  const t = u(this, F, Gk).call(this, this.position.y);
  this.cursor && (this.cursor.value = `${this.position.x * 100}% ${t * 100}%`), u(this, F, UO).call(this);
}, // Sync the X/Y number fields to the current position (percentage 0-100).
UO = function() {
  l(this, F, gu) && this.xInput && this.yInput && (this.xInput.setAttribute("value", Math.round(this.position.x * 100)), this.yInput.setAttribute("value", Math.round(this.position.y * 100)));
}, Un = function() {
  const t = this.value;
  this.getAttribute("value") !== t && (g(this, Jh, !0), this.setAttribute("value", t), g(this, Jh, !1)), u(this, F, Ou).call(this);
}, Ou = function() {
  const t = l(this, Ed), i = Math.round(this.position.x * 100) === Math.round(t.x * 100) && Math.round(this.position.y * 100) === Math.round(t.y * 100);
  this.toggleAttribute("default", i), this.style.setProperty("--is-not-default", i ? "0" : "1");
}, sA = function() {
  this.position = { ...l(this, Ed) }, u(this, F, Ps).call(this), u(this, F, Un).call(this), u(this, F, Ra).call(this), u(this, F, bu).call(this);
};
customElements.define("fig-joystick", yQ);
var Ld, HO;
class nA extends HTMLElement {
  constructor() {
    super(...arguments);
    O(this, Ld);
  }
  get durationPropertyName() {
    return this.localName === "fig-skeleton" ? "--fig-skeleton-duration" : "--fig-shimmer-duration";
  }
  connectedCallback() {
    const t = this.getAttribute("duration");
    t && this.style.setProperty(this.durationPropertyName, t), u(this, Ld, HO).call(this);
  }
  static get observedAttributes() {
    return ["duration", "playing", "aria-label", "aria-labelledby"];
  }
  get playing() {
    return this.getAttribute("playing") !== "false";
  }
  set playing(t) {
    t ? this.removeAttribute("playing") : this.setAttribute("playing", "false");
  }
  attributeChangedCallback(t, i, s) {
    t === "duration" && this.style.setProperty(this.durationPropertyName, s || "1.5s"), (t === "playing" || t === "aria-label" || t === "aria-labelledby") && u(this, Ld, HO).call(this);
  }
}
Ld = new WeakSet(), HO = function() {
  const t = this.playing;
  this.setAttribute("aria-busy", t ? "true" : "false"), this.hasAttribute("aria-label") || this.hasAttribute("aria-labelledby") ? (this.hasAttribute("role") || this.setAttribute("role", "status"), this.removeAttribute("aria-hidden")) : (this.removeAttribute("role"), this.setAttribute("aria-hidden", "true"));
};
customElements.define("fig-shimmer", nA);
class xQ extends nA {
  connectedCallback() {
    super.connectedCallback(), this.inert = !0, this.setAttribute("inert", "");
  }
}
customElements.define("fig-skeleton", xQ);
var Zt, Mn, Ns, na, Md, KO;
class rA extends HTMLElement {
  constructor() {
    super(...arguments);
    O(this, Md);
    O(this, Zt, null);
    O(this, Mn, null);
    O(this, Ns, (t) => {
      t.stopPropagation(), this.open = !this.open;
    });
    O(this, na, (t) => {
      t.key !== "Enter" && t.key !== " " || (t.preventDefault(), t.stopPropagation(), this.open = !this.open);
    });
  }
  connectedCallback() {
    u(this, Md, KO).call(this);
  }
  disconnectedCallback() {
    l(this, Mn) && l(this, Mn).removeEventListener("click", l(this, Ns)), l(this, Zt) && (l(this, Zt).removeEventListener("click", l(this, Ns)), l(this, Zt).removeEventListener("keydown", l(this, na)), l(this, Zt).querySelector("h3")?.removeEventListener("click", l(this, Ns)));
  }
  attributeChangedCallback(t, i, s) {
    if (i !== s) {
      if (t === "open") {
        l(this, Zt)?.setAttribute("aria-expanded", String(this.open));
        return;
      }
      u(this, Md, KO).call(this);
    }
  }
  get open() {
    const t = this.getAttribute("open");
    return t !== null && t !== "false";
  }
  set open(t) {
    const i = this.open;
    t ? this.setAttribute("open", "true") : this.setAttribute("open", "false"), l(this, Zt)?.setAttribute("aria-expanded", String(!!t)), i !== !!t && this.dispatchEvent(
      new CustomEvent("openchange", {
        detail: { open: !!t },
        bubbles: !0
      })
    );
  }
}
Zt = new WeakMap(), Mn = new WeakMap(), Ns = new WeakMap(), na = new WeakMap(), Md = new WeakSet(), KO = function() {
  const t = this.hasAttribute("collapsible"), s = this.getAttribute("name") || (t ? "Group" : null), r = this.querySelector(":scope > fig-header");
  if (!s && !t && !r) {
    l(this, Zt) && l(this, Zt).dataset.generated && (l(this, Zt).remove(), g(this, Zt, null), g(this, Mn, null));
    return;
  }
  r ? g(this, Zt, r) : (!l(this, Zt) || !l(this, Zt).dataset.generated) && (g(this, Zt, document.createElement("fig-header")), l(this, Zt).setAttribute("borderless", ""), l(this, Zt).dataset.generated = "true", this.prepend(l(this, Zt)));
  let o = l(this, Zt).querySelector("h3");
  if (o || (o = document.createElement("h3"), l(this, Zt).prepend(o)), o.id || (o.id = Ss()), l(this, Zt).dataset.generated && (o.textContent = s), this.hasAttribute("role") || this.setAttribute("role", "group"), !this.hasAttribute("aria-label") && !this.hasAttribute("aria-labelledby") && this.setAttribute("aria-labelledby", o.id), t) {
    if (!o.querySelector(".fig-group-chevron")) {
      const a = nn("chevron", {
        size: "small",
        className: "fig-group-chevron"
      });
      o.prepend(a);
    }
    g(this, Mn, o.querySelector(".fig-group-chevron")), o.removeEventListener("click", l(this, Ns)), l(this, Zt).removeEventListener("click", l(this, Ns)), l(this, Zt).addEventListener("click", l(this, Ns)), l(this, Zt).setAttribute("role", "button"), l(this, Zt).setAttribute("tabindex", "0"), l(this, Zt).setAttribute("aria-expanded", String(this.open)), l(this, Zt).removeEventListener("keydown", l(this, na)), l(this, Zt).addEventListener("keydown", l(this, na)), this.hasAttribute("open") || (this.setAttribute("open", "false"), l(this, Zt).setAttribute("aria-expanded", "false"));
  } else
    o.removeEventListener("click", l(this, Ns)), l(this, Zt).removeEventListener("click", l(this, Ns)), l(this, Zt).removeAttribute("role"), l(this, Zt).removeAttribute("tabindex"), l(this, Zt).removeAttribute("aria-expanded"), l(this, Zt).removeEventListener("keydown", l(this, na)), l(this, Mn) && (l(this, Mn).remove(), g(this, Mn, null)), this.removeAttribute("open");
}, zt(rA, "observedAttributes", ["name", "collapsible", "open"]);
customElements.define("fig-group", rA);
class wQ extends HTMLElement {
}
customElements.define("fig-header", wQ);
class SQ extends HTMLElement {
}
customElements.define("fig-footer", SQ);
class kQ extends HTMLElement {
  connectedCallback() {
    this.hasAttribute("role") || this.setAttribute("role", "status"), !this.hasAttribute("aria-label") && !this.hasAttribute("aria-labelledby") && this.setAttribute("aria-label", "Loading");
  }
}
customElements.define("fig-spinner", kQ);
var Id, JO;
class AQ extends HTMLElement {
  constructor() {
    super(...arguments);
    O(this, Id);
  }
  static get observedAttributes() {
    return ["fit"];
  }
  connectedCallback() {
    u(this, Id, JO).call(this);
  }
  attributeChangedCallback(t, i, s) {
    i !== s && t === "fit" && u(this, Id, JO).call(this);
  }
}
Id = new WeakSet(), JO = function() {
  const t = this.getAttribute("fit");
  t ? this.style.setProperty("--fig-preview-fit", t) : this.style.removeProperty("--fig-preview-fit");
};
customElements.define("fig-preview", AQ);
const $Q = {
  chevron: "--icon-16-chevron",
  checkmark: "--icon-16-checkmark",
  reset: "--icon-16-reset",
  "arrow-left": "--icon-16-arrow-left",
  steppers: "--icon-24-steppers",
  eyedropper: "--icon-24-eyedropper",
  add: "--icon-24-add",
  minus: "--icon-24-minus",
  back: "--icon-24-back",
  forward: "--icon-24-forward",
  close: { medium: "--icon-24-close", small: "--icon-16-close" },
  rotate: "--icon-24-rotate",
  swap: "--icon-24-swap",
  play: "--icon-24-play",
  pause: "--icon-24-pause",
  search: "--icon-24-search",
  visible: { medium: "--icon-24-visible", small: "--icon-16-visible" },
  hidden: { medium: "--icon-24-hidden", small: "--icon-16-hidden" }
};
function CQ(n, e = "medium") {
  const t = n && $Q[n];
  if (!t) return "";
  const i = typeof t == "string" ? t : t[e === "small" ? "small" : "medium"];
  return i ? `var(${i})` : "";
}
var Rd, tv;
class PQ extends HTMLElement {
  constructor() {
    super(...arguments);
    O(this, Rd);
  }
  static get observedAttributes() {
    return ["name", "size", "color"];
  }
  connectedCallback() {
    u(this, Rd, tv).call(this);
  }
  attributeChangedCallback(t, i, s) {
    i !== s && u(this, Rd, tv).call(this);
  }
}
Rd = new WeakSet(), tv = function() {
  const t = this.getAttribute("name"), i = this.getAttribute("size") || "medium", s = CQ(t, i);
  s ? this.style.setProperty("--icon", s) : this.style.removeProperty("--icon"), i === "small" ? this.style.setProperty("--size", "var(--spacer-3)") : this.style.removeProperty("--size");
  const r = this.getAttribute("color");
  r ? this.style.backgroundColor = r : this.style.removeProperty("background-color"), this.hasAttribute("aria-hidden") || this.setAttribute("aria-hidden", "true");
};
customElements.define("fig-icon", PQ);
class QQ extends HTMLElement {
}
customElements.define("fig-content", QQ);
class TQ extends HTMLElement {
}
customElements.define("fig-tab-content", TQ);
class EQ extends HTMLElement {
}
customElements.define("fig-button-combo", EQ);
class LQ extends HTMLElement {
}
customElements.define("fig-input-combo", LQ);
var We, Le, Bs, ra, oa, yt, yp, ev, oA, xp, iv, ec, wp, sv, _r, Sp, Da, nv, lA, aA;
class MQ extends HTMLElement {
  constructor() {
    super(...arguments);
    O(this, yt);
    O(this, We, null);
    O(this, Le, null);
    O(this, Bs, null);
    O(this, ra, u(this, yt, lA).bind(this));
    O(this, oa, u(this, yt, aA).bind(this));
    O(this, ec, () => {
      const t = l(this, yt, yp);
      this.dispatchEvent(
        new CustomEvent(t, { bubbles: !0, composed: !0 })
      );
    });
  }
  static get observedAttributes() {
    return [
      "value",
      "selected",
      "disabled",
      "alpha",
      "control",
      "aria-label",
      "aria-labelledby",
      "aria-describedby"
    ];
  }
  connectedCallback() {
    u(this, yt, iv).call(this), u(this, yt, Sp).call(this);
  }
  disconnectedCallback() {
    u(this, yt, ev).call(this), this.removeEventListener("click", l(this, ec));
  }
  attributeChangedCallback(t, i, s) {
    if (i !== s && this.isConnected)
      switch (t) {
        case "control":
          u(this, yt, iv).call(this);
          break;
        case "value":
        case "selected":
        case "disabled":
        case "aria-label":
        case "aria-labelledby":
        case "aria-describedby":
          u(this, yt, Sp).call(this), u(this, yt, Da).call(this);
          break;
      }
  }
  get value() {
    return u(this, yt, _r).call(this, this.getAttribute("value"));
  }
  set value(t) {
    if (t == null || t === "") {
      this.removeAttribute("value");
      return;
    }
    this.setAttribute("value", u(this, yt, _r).call(this, t));
  }
  get selected() {
    return this.hasAttribute("selected");
  }
  set selected(t) {
    this.toggleAttribute("selected", !!t);
  }
  get disabled() {
    return this.hasAttribute("disabled");
  }
  set disabled(t) {
    this.toggleAttribute("disabled", !!t);
  }
}
We = new WeakMap(), Le = new WeakMap(), Bs = new WeakMap(), ra = new WeakMap(), oa = new WeakMap(), yt = new WeakSet(), yp = function() {
  return this.getAttribute("control") || "color";
}, ev = function() {
  l(this, We) && (l(this, We).removeEventListener("input", l(this, ra)), l(this, We).removeEventListener("change", l(this, oa))), l(this, Le) && (l(this, Le).removeEventListener("input", l(this, ra)), l(this, Le).removeEventListener("change", l(this, oa))), l(this, Bs) && (l(this, Bs).disconnect(), g(this, Bs, null));
}, oA = function() {
  l(this, Bs) && (l(this, Bs).disconnect(), g(this, Bs, null)), l(this, Le) && (g(this, Bs, new MutationObserver(() => {
    l(this, Le)?.hasAttribute("selected") && l(this, Le).getAttribute("selected") !== "false" ? this.hasAttribute("selected") || this.setAttribute("selected", "") : this.hasAttribute("selected") && this.removeAttribute("selected");
  })), l(this, Bs).observe(l(this, Le), {
    attributes: !0,
    attributeFilter: ["selected"]
  }));
}, xp = function() {
  const t = this.getAttribute("alpha");
  return t === null || t !== "false";
}, iv = function() {
  const t = l(this, yt, yp);
  if (t === "add" || t === "remove") {
    const c = t === "add" ? "add" : "minus", d = this.getAttribute("aria-label") || (t === "add" ? "Add color stop" : "Remove color stop");
    this.innerHTML = `<fig-button icon variant="ghost" aria-label="${d}"><fig-icon name="${c}"></fig-icon></fig-button>`, g(this, We, null), g(this, Le, null), this.addEventListener("click", l(this, ec)), u(this, yt, Da).call(this);
    return;
  }
  this.removeEventListener("click", l(this, ec));
  const i = (this.getAttribute("value") || "").trim(), s = u(this, yt, _r).call(this, i), r = u(this, yt, sv).call(this, i), o = l(this, yt, xp) ? "" : 'alpha="false"', a = r < 1 ? JSON.stringify({
    type: "solid",
    color: s,
    opacity: Math.round(r * 100)
  }) : JSON.stringify({ type: "solid", color: s }), h = r < 1 ? ` alpha="${r}"` : "";
  this.innerHTML = Ba() ? `<fig-fill-picker mode="solid" ${o} value='${a}'>
          <fig-chit background="${s}"${h}></fig-chit>
        </fig-fill-picker>` : `<fig-chit background="${s}"${h}></fig-chit>`, g(this, We, this.querySelector("fig-fill-picker")), g(this, Le, this.querySelector("fig-chit")), u(this, yt, ev).call(this), l(this, We)?.addEventListener("input", l(this, ra)), l(this, We)?.addEventListener("change", l(this, oa)), l(this, We) || (l(this, Le)?.addEventListener("input", l(this, ra)), l(this, Le)?.addEventListener("change", l(this, oa))), u(this, yt, oA).call(this), u(this, yt, Da).call(this);
}, ec = new WeakMap(), wp = function(t) {
  if (!t) return "#D9D9D9";
  const i = t.replace("#", "").trim();
  if (i.length === 3 || i.length === 4) {
    const [s, r, o] = i;
    return `#${s}${s}${r}${r}${o}${o}`.toUpperCase();
  }
  return i.length === 6 || i.length === 8 ? `#${i.slice(0, 6)}`.toUpperCase() : "#D9D9D9";
}, sv = function(t) {
  if (!t) return 1;
  const i = String(t).trim(), s = i.replace(/^#/, "");
  if (/^[0-9a-f]{4}$/i.test(s)) {
    const o = s[3];
    return parseInt(`${o}${o}`, 16) / 255;
  }
  if (/^[0-9a-f]{8}$/i.test(s))
    return parseInt(s.slice(6, 8), 16) / 255;
  const r = i.match(
    /rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*([\d.]+)\s*\)/i
  );
  return r ? parseFloat(r[1]) : 1;
}, _r = function(t) {
  if (!t) return "#D9D9D9";
  const i = String(t).trim();
  if (i.startsWith("{"))
    try {
      const s = JSON.parse(i);
      if (s?.color)
        return u(this, yt, _r).call(this, s.color);
    } catch {
    }
  if (i.startsWith("#"))
    return u(this, yt, wp).call(this, i);
  if (/^[0-9a-f]{3,4}$|^[0-9a-f]{6}$|^[0-9a-f]{8}$/i.test(i))
    return u(this, yt, wp).call(this, i);
  try {
    const { ctx: s } = q0(1, 1);
    s.fillStyle = "#000000", s.fillStyle = i;
    const r = s.fillStyle;
    if (r.startsWith("#"))
      return u(this, yt, wp).call(this, r);
    const o = r.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
    if (o) {
      const a = (h) => Math.max(0, Math.min(255, Number(h))).toString(16).padStart(2, "0");
      return `#${a(o[1])}${a(o[2])}${a(o[3])}`.toUpperCase();
    }
  } catch {
  }
  return "#D9D9D9";
}, Sp = function() {
  const t = this.getAttribute("value"), i = u(this, yt, _r).call(this, t), s = u(this, yt, sv).call(this, t);
  if (t !== i && s >= 1) {
    this.setAttribute("value", i);
    return;
  }
  if (l(this, We)) {
    u(this, yt, Da).call(this);
    const r = s < 1 ? { type: "solid", color: i, opacity: Math.round(s * 100) } : { type: "solid", color: i };
    l(this, We).setAttribute("value", JSON.stringify(r)), l(this, yt, xp) ? l(this, We).removeAttribute("alpha") : l(this, We).setAttribute("alpha", "false"), this.hasAttribute("disabled") ? l(this, We).setAttribute("disabled", "") : l(this, We).removeAttribute("disabled");
  }
  l(this, Le) && (u(this, yt, Da).call(this), l(this, Le).setAttribute("background", i), s < 1 ? l(this, Le).setAttribute("alpha", String(s)) : l(this, Le).removeAttribute("alpha"), this.hasAttribute("disabled") ? l(this, Le).setAttribute("disabled", "") : l(this, Le).removeAttribute("disabled"));
}, Da = function() {
  const t = l(this, yt, yp), i = this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false", s = this.hasAttribute("selected") && this.getAttribute("selected") !== "false";
  if (this.setAttribute("aria-disabled", i ? "true" : "false"), this.setAttribute("aria-pressed", s ? "true" : "false"), t === "add" || t === "remove") {
    const c = this.querySelector("fig-button"), d = this.getAttribute("aria-label") || (t === "add" ? "Add color stop" : "Remove color stop");
    c?.setAttribute("aria-label", d), i ? c?.setAttribute("disabled", "") : c?.removeAttribute("disabled");
    return;
  }
  const r = l(this, We) || l(this, Le);
  if (!r) return;
  const o = this.getAttribute("aria-label") || "Color stop", a = this.getAttribute("aria-labelledby"), h = this.getAttribute("aria-describedby");
  a ? (r.setAttribute("aria-labelledby", a), r.removeAttribute("aria-label")) : (r.setAttribute("aria-label", o), r.removeAttribute("aria-labelledby")), h ? r.setAttribute("aria-describedby", h) : r.removeAttribute("aria-describedby");
}, nv = function(t, i) {
  const s = u(this, yt, _r).call(this, t?.color), r = u(this, yt, _r).call(this, this.getAttribute("value"));
  s !== r ? this.setAttribute("value", s) : u(this, yt, Sp).call(this);
  const o = { color: this.value };
  l(this, yt, xp) && (t?.opacity !== void 0 ? o.opacity = t.opacity : t?.alpha !== void 0 && (o.opacity = Math.round(t.alpha * 100))), this.dispatchEvent(
    new CustomEvent(i, {
      bubbles: !0,
      cancelable: !0,
      composed: !0,
      detail: o
    })
  );
}, lA = function(t) {
  t.stopPropagation(), u(this, yt, nv).call(this, t.detail || { color: t.target?.value }, "input");
}, aA = function(t) {
  t.stopPropagation(), u(this, yt, nv).call(this, t.detail || { color: t.target?.value }, "change");
};
customElements.define("fig-color-tip", MQ);
class IQ extends HTMLElement {
  static get observedAttributes() {
    return ["selected", "disabled"];
  }
  connectedCallback() {
    this.setAttribute("role", "option"), this.hasAttribute("tabindex") || this.setAttribute("tabindex", "0"), this.setAttribute(
      "aria-selected",
      this.hasAttribute("selected") ? "true" : "false"
    ), this.hasAttribute("disabled") && this.setAttribute("aria-disabled", "true");
  }
  attributeChangedCallback(e) {
    e === "selected" && this.setAttribute(
      "aria-selected",
      this.hasAttribute("selected") ? "true" : "false"
    ), e === "disabled" && (this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false" ? (this.setAttribute("aria-disabled", "true"), this.setAttribute("tabindex", "-1")) : (this.removeAttribute("aria-disabled"), this.setAttribute("tabindex", "0")));
  }
}
customElements.define("fig-choice", IQ);
var si, Dd, Zd, Xd, wo, So, js, Vs, Xt, la, V, rv, ov, kp, lv, hA, vu, av, hv, cA, uA, Ap, Yo, dA, cv, uv, dv, yu, fv, fA, pv, $p, Cp, pA;
class RQ extends HTMLElement {
  constructor() {
    super();
    O(this, V);
    O(this, si, null);
    O(this, Dd, u(this, V, cA).bind(this));
    O(this, Zd, u(this, V, uA).bind(this));
    O(this, Xd, u(this, V, Yo).bind(this));
    O(this, wo, null);
    O(this, So, null);
    O(this, js, null);
    O(this, Vs, null);
    O(this, Xt, null);
    O(this, la, !1);
  }
  static get observedAttributes() {
    return [
      "value",
      "disabled",
      "choice-element",
      "columns",
      "drag",
      "layout",
      "overflow",
      "loop"
    ];
  }
  get choices() {
    return Array.from(this.querySelectorAll(`:scope > ${l(this, V, kp)}`));
  }
  get selectedChoice() {
    return l(this, si);
  }
  set selectedChoice(t) {
    if (t && !this.contains(t)) return;
    const i = this.choices;
    for (const r of i) {
      const o = r === t, a = r.hasAttribute("selected");
      o && !a ? r.setAttribute("selected", "") : !o && a && r.removeAttribute("selected");
    }
    g(this, si, t);
    const s = t?.getAttribute("value") ?? "";
    this.getAttribute("value") !== s && s && this.setAttribute("value", s), u(this, V, Cp).call(this, t);
  }
  get value() {
    return l(this, si)?.getAttribute("value") ?? "";
  }
  set value(t) {
    t == null || t === "" || this.setAttribute("value", String(t));
  }
  connectedCallback() {
    this.setAttribute("role", "listbox"), this.shadowRoot && this.shadowRoot.replaceChildren(), u(this, V, lv).call(this), u(this, V, dv).call(this), this.addEventListener("click", l(this, Dd)), this.addEventListener("keydown", l(this, Zd)), this.addEventListener("scroll", l(this, Xd)), u(this, V, yu).call(this), u(this, V, cv).call(this), u(this, V, pA).call(this), u(this, V, dA).call(this), tn(this, () => {
      u(this, V, vu).call(this), u(this, V, Yo).call(this), u(this, V, hA).call(this);
    });
  }
  disconnectedCallback() {
    this.removeEventListener("click", l(this, Dd)), this.removeEventListener("keydown", l(this, Zd)), this.removeEventListener("scroll", l(this, Xd)), u(this, V, uv).call(this), l(this, wo)?.disconnect(), g(this, wo, null), l(this, So)?.disconnect(), g(this, So, null), u(this, V, fv).call(this);
  }
  attributeChangedCallback(t, i, s) {
    if (t === "value" && s !== i && s && u(this, V, av).call(this, s), t === "disabled") {
      const r = s !== null && s !== "false", o = this.choices;
      for (const a of o)
        r ? (a.setAttribute("aria-disabled", "true"), a.setAttribute("tabindex", "-1")) : (a.removeAttribute("aria-disabled"), a.setAttribute("tabindex", "0"));
    }
    t === "choice-element" && requestAnimationFrame(() => u(this, V, vu).call(this)), t === "columns" && (u(this, V, lv).call(this), u(this, V, $p).call(this)), t === "drag" && (l(this, V, ov) ? u(this, V, cv).call(this) : u(this, V, uv).call(this)), t === "overflow" && (u(this, V, yu).call(this), requestAnimationFrame(() => u(this, V, Yo).call(this))), t === "layout" && (u(this, V, yu).call(this), s === "horizontal" ? this.scrollTop = 0 : this.scrollLeft = 0, u(this, V, $p).call(this));
  }
}
si = new WeakMap(), Dd = new WeakMap(), Zd = new WeakMap(), Xd = new WeakMap(), wo = new WeakMap(), So = new WeakMap(), js = new WeakMap(), Vs = new WeakMap(), Xt = new WeakMap(), la = new WeakMap(), V = new WeakSet(), rv = function() {
  return this.getAttribute("overflow") === "scrollbar" ? "scrollbar" : "buttons";
}, ov = function() {
  const t = this.getAttribute("drag");
  return t === null || t !== "false";
}, kp = function() {
  return this.getAttribute("choice-element") || "fig-choice";
}, lv = function() {
  const t = this.getAttribute("columns"), i = t === null ? NaN : Number(t);
  Number.isInteger(i) && i > 0 ? this.style.setProperty("--fig-chooser-grid-columns", String(i)) : this.style.removeProperty("--fig-chooser-grid-columns");
}, hA = function() {
  const t = () => {
    this.isConnected && l(this, si) && u(this, V, Cp).call(this, l(this, si), "auto");
  }, i = () => {
    const s = this.querySelectorAll("img, video");
    for (const r of s) {
      if (r.tagName === "IMG" ? r.complete : r.readyState >= 1) continue;
      const o = () => {
        r.removeEventListener("load", o), r.removeEventListener("loadedmetadata", o), r.removeEventListener("error", o), t();
      };
      r.addEventListener("load", o), r.addEventListener("loadedmetadata", o), r.addEventListener("error", o);
    }
  };
  requestAnimationFrame(() => {
    i(), t();
  });
}, vu = function() {
  const t = this.choices;
  if (!t.length) {
    g(this, si, null);
    return;
  }
  const i = this.getAttribute("value");
  if (i && u(this, V, av).call(this, i)) return;
  const s = t.find((r) => r.hasAttribute("selected"));
  if (s) {
    this.selectedChoice = s;
    return;
  }
  this.selectedChoice = t[0];
}, av = function(t) {
  const i = this.choices;
  for (const s of i)
    if (s.getAttribute("value") === t)
      return this.selectedChoice = s, !0;
  return !1;
}, hv = function(t) {
  const i = l(this, V, kp);
  let s = t;
  for (; s && s !== this; ) {
    if (s.matches(i)) return s;
    s = s.parentElement;
  }
  return null;
}, cA = function(t) {
  if (this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false")
    return;
  const i = u(this, V, hv).call(this, t.target);
  i && (i.hasAttribute("disabled") && i.getAttribute("disabled") !== "false" || (this.selectedChoice = i, u(this, V, Ap).call(this)));
}, uA = function(t) {
  if (this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false")
    return;
  const i = this.choices.filter(
    (a) => !a.hasAttribute("disabled") || a.getAttribute("disabled") === "false"
  );
  if (!i.length) return;
  const s = i.indexOf(l(this, si));
  let r = s;
  const o = this.hasAttribute("loop");
  switch (t.key) {
    case "ArrowDown":
    case "ArrowRight":
      t.preventDefault(), s < i.length - 1 ? r = s + 1 : o && (r = 0);
      break;
    case "ArrowUp":
    case "ArrowLeft":
      t.preventDefault(), s > 0 ? r = s - 1 : o && (r = i.length - 1);
      break;
    case "Home":
      t.preventDefault(), r = 0;
      break;
    case "End":
      t.preventDefault(), r = i.length - 1;
      break;
    case "Enter":
    case " ":
      if (t.preventDefault(), document.activeElement?.matches(l(this, V, kp))) {
        const a = u(this, V, hv).call(this, document.activeElement);
        a && a !== l(this, si) && (this.selectedChoice = a, u(this, V, Ap).call(this));
      }
      return;
    default:
      return;
  }
  r !== s && i[r] && (this.selectedChoice = i[r], i[r].focus(), u(this, V, Ap).call(this));
}, Ap = function() {
  const t = this.value;
  this.dispatchEvent(
    new CustomEvent("input", { detail: t, bubbles: !0 })
  ), this.dispatchEvent(
    new CustomEvent("change", { detail: t, bubbles: !0 })
  );
}, Yo = function() {
  if (l(this, V, rv) === "scrollbar") return;
  const t = this.getAttribute("layout") === "horizontal";
  Hx(this, this, t ? "x" : "y");
}, dA = function() {
  l(this, So)?.disconnect(), g(this, So, new ResizeObserver(() => {
    u(this, V, Yo).call(this), u(this, V, $p).call(this);
  })), l(this, So).observe(this);
}, cv = function() {
  if (l(this, Xt)?.bound || !l(this, V, ov)) return;
  const t = (a) => {
    a.button !== 0 || a.target.closest("[data-fig-chooser-nav]") || !(this.getAttribute("layout") === "horizontal" ? this.scrollWidth > this.clientWidth : this.scrollHeight > this.clientHeight) || (l(this, Xt).active = !0, l(this, Xt).didDrag = !1, l(this, Xt).startX = a.clientX, l(this, Xt).startY = a.clientY, l(this, Xt).scrollLeft = this.scrollLeft, l(this, Xt).scrollTop = this.scrollTop, this.style.cursor = "grab", this.style.userSelect = "none");
  }, i = (a) => {
    if (!l(this, Xt).active) return;
    const h = this.getAttribute("layout") === "horizontal", c = a.clientX - l(this, Xt).startX, d = a.clientY - l(this, Xt).startY;
    !l(this, Xt).didDrag && Math.abs(h ? c : d) > 3 && (l(this, Xt).didDrag = !0, this.style.cursor = "grabbing", this.setPointerCapture(a.pointerId)), l(this, Xt).didDrag && (h ? this.scrollLeft = l(this, Xt).scrollLeft - c : this.scrollTop = l(this, Xt).scrollTop - d);
  }, s = (a) => {
    if (!l(this, Xt).active) return;
    const h = l(this, Xt).didDrag;
    if (l(this, Xt).active = !1, l(this, Xt).didDrag = !1, this.style.cursor = "", this.style.userSelect = "", a.pointerId !== void 0)
      try {
        this.releasePointerCapture(a.pointerId);
      } catch {
      }
    h && (a.preventDefault(), a.stopPropagation());
  }, r = (a) => {
    l(this, Xt)?.suppressClick && (a.stopPropagation(), a.preventDefault(), l(this, Xt).suppressClick = !1);
  }, o = (a) => {
    l(this, Xt)?.didDrag && (l(this, Xt).suppressClick = !0, setTimeout(() => {
      l(this, Xt) && (l(this, Xt).suppressClick = !1);
    }, 0));
  };
  g(this, Xt, {
    active: !1,
    didDrag: !1,
    suppressClick: !1,
    startX: 0,
    startY: 0,
    scrollLeft: 0,
    scrollTop: 0,
    bound: !0,
    onPointerDown: t,
    onPointerMove: i,
    onPointerUp: s,
    onClick: r,
    onPointerUpCapture: o
  }), this.addEventListener("pointerdown", t), window.addEventListener("pointermove", i), window.addEventListener("pointerup", s), this.addEventListener("pointerup", o, !0), this.addEventListener("click", r, !0);
}, uv = function() {
  l(this, Xt)?.bound && (this.removeEventListener("pointerdown", l(this, Xt).onPointerDown), window.removeEventListener("pointermove", l(this, Xt).onPointerMove), window.removeEventListener("pointerup", l(this, Xt).onPointerUp), this.removeEventListener(
    "pointerup",
    l(this, Xt).onPointerUpCapture,
    !0
  ), this.removeEventListener("click", l(this, Xt).onClick, !0), this.style.cursor = "", this.style.userSelect = "", g(this, Xt, null));
}, dv = function() {
  if (l(this, la)) return;
  const t = this.querySelector(":scope > [data-fig-chooser-scroll]");
  if (t) {
    g(this, la, !0);
    try {
      const i = Array.from(t.childNodes);
      t.replaceWith(...i);
    } finally {
      g(this, la, !1);
    }
  }
}, yu = function() {
  l(this, V, rv) === "scrollbar" ? u(this, V, fv).call(this) : u(this, V, fA).call(this);
}, fv = function() {
  l(this, js)?.remove(), l(this, Vs)?.remove(), g(this, js, null), g(this, Vs, null), this.classList.remove("overflow-start", "overflow-end");
}, fA = function() {
  if (l(this, js) && l(this, Vs) && this.contains(l(this, js)) && this.contains(l(this, Vs)))
    return;
  l(this, js)?.remove(), l(this, Vs)?.remove(), g(this, js, null), g(this, Vs, null);
  const t = Ux({
    owner: "chooser",
    startClass: "fig-chooser-nav-start",
    endClass: "fig-chooser-nav-end",
    chevronClass: "fig-chooser-nav-chevron",
    onStart: () => u(this, V, pv).call(this, -1),
    onEnd: () => u(this, V, pv).call(this, 1)
  });
  g(this, js, t.start), g(this, Vs, t.end), this.prepend(l(this, js)), this.append(l(this, Vs));
}, pv = function(t) {
  const i = this.getAttribute("layout") === "horizontal";
  Wm(this, i ? "x" : "y", t);
}, $p = function() {
  l(this, si) && u(this, V, Cp).call(this, l(this, si), "auto");
}, Cp = function(t, i = "smooth") {
  t && requestAnimationFrame(() => {
    if (!t.isConnected) return;
    const s = this.scrollHeight > this.clientHeight, r = this.scrollWidth > this.clientWidth;
    if (!r && !s) return;
    const o = t.getBoundingClientRect(), a = this.getBoundingClientRect(), h = { behavior: i };
    let c = !1;
    if (s) {
      const d = o.top - a.top + this.scrollTop, f = this.scrollHeight - this.clientHeight;
      h.top = Math.max(
        0,
        Math.min(d + o.height / 2 - this.clientHeight / 2, f)
      ), c = !0;
    }
    if (r) {
      const d = o.left - a.left + this.scrollLeft, f = this.scrollWidth - this.clientWidth;
      h.left = Math.max(
        0,
        Math.min(d + o.width / 2 - this.clientWidth / 2, f)
      ), c = !0;
    }
    c && this.scrollTo(h), u(this, V, Yo).call(this);
  });
}, pA = function() {
  l(this, wo)?.disconnect(), g(this, wo, new MutationObserver(() => {
    if (l(this, la)) return;
    u(this, V, dv).call(this), u(this, V, yu).call(this);
    const t = this.choices;
    l(this, si) && !t.includes(l(this, si)) ? (g(this, si, null), u(this, V, vu).call(this)) : !l(this, si) && t.length && u(this, V, vu).call(this), requestAnimationFrame(() => u(this, V, Yo).call(this));
  })), l(this, wo).observe(this, { childList: !0, subtree: !1 });
};
customElements.define("fig-chooser", RQ);
var ko, yr, In, ic, Me, ni, Ys, Ii, Q, Qs, Pp, xu, wu, mA, bA, gv, OA, Za, vA, Qp, Tp, Ep, yA, xA, mv, wA, zd, _d, Fd, SA, bv, Ov, vv, yv, Lp, xv, wv, kA, Mp, Sv, AA, $A, CA, PA, Ip, kv, Av, Wo, $v, qd, Nd, Cv, Bd, jd, Vd, Yd, Wd, aa, Go;
class gA extends HTMLElement {
  constructor() {
    super(...arguments);
    O(this, Q);
    O(this, ko, !1);
    O(this, yr, !1);
    O(this, In, null);
    O(this, ic, !1);
    O(this, Me, null);
    O(this, ni, null);
    O(this, Ys, null);
    O(this, Ii, null);
    O(this, zd, (t) => {
      if (l(this, yr)) {
        g(this, yr, !1);
        return;
      }
      if (this.getAttribute("type") === "color" && l(this, Q, Pp) && !l(this, Q, Qs)) {
        u(this, Q, Mp).call(this);
        return;
      }
      this.select();
    });
    O(this, _d, (t) => {
      this.contains(t.target) || (l(this, Me) || l(this, ni)) && t.target.closest?.("dialog, [popover]") || this.deselect();
    });
    O(this, Fd, (t) => {
      if (!t.defaultPrevented) {
        if (t.target === this && l(this, Q, xu) && ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(t.key)) {
          u(this, Q, SA).call(this, t) && (t.preventDefault(), this.hasAttribute("selected") || this.select());
          return;
        }
        if (!(t.key !== "Enter" && t.key !== " ")) {
          if (t.target === this && !this.hasAttribute("selected")) {
            t.preventDefault(), this.getAttribute("type") === "color" && l(this, Q, Pp) && !l(this, Q, Qs) ? u(this, Q, Mp).call(this) : this.select();
            return;
          }
          this.hasAttribute("selected") && this.getAttribute("type") === "color" && l(this, Q, Pp) && (t.preventDefault(), l(this, Q, Qs) || u(this, Q, Mp).call(this));
        }
      }
    });
    O(this, qd, (t) => {
      t.stopPropagation();
      const i = u(this, Q, $v).call(this, t.detail);
      i && (this.setAttribute("color", u(this, Q, Wo).call(this, i.color, i.opacity)), this.dispatchEvent(
        new CustomEvent("input", {
          bubbles: !0,
          detail: i
        })
      ));
    });
    O(this, Nd, (t) => {
      t.stopPropagation();
      const i = u(this, Q, $v).call(this, t.detail);
      i && (this.setAttribute("color", u(this, Q, Wo).call(this, i.color, i.opacity)), this.dispatchEvent(
        new CustomEvent("change", {
          bubbles: !0,
          detail: i
        })
      ));
    });
    O(this, Bd, (t) => {
      t.stopPropagation();
      const i = u(this, Q, Cv).call(this, t.target.value);
      this.setAttribute("color", u(this, Q, Wo).call(this, i.color, i.opacity)), this.dispatchEvent(
        new CustomEvent("input", {
          bubbles: !0,
          detail: i
        })
      );
    });
    O(this, jd, (t) => {
      t.stopPropagation();
      const i = u(this, Q, Cv).call(this, t.target.value);
      this.setAttribute("color", u(this, Q, Wo).call(this, i.color, i.opacity)), this.removeAttribute("selected"), this.dispatchEvent(
        new CustomEvent("change", {
          bubbles: !0,
          detail: i
        })
      );
    });
    O(this, Vd, () => {
      this.removeAttribute("selected");
    });
    O(this, Yd, (t) => {
      t.stopPropagation(), t.detail?.color && (this.setAttribute(
        "color",
        u(this, Q, Wo).call(this, t.detail.color, t.detail.opacity)
      ), this.dispatchEvent(
        new CustomEvent("input", {
          bubbles: !0,
          detail: { color: t.detail.color, opacity: t.detail.opacity }
        })
      ));
    });
    O(this, Wd, (t) => {
      t.stopPropagation(), t.detail?.color && (this.setAttribute(
        "color",
        u(this, Q, Wo).call(this, t.detail.color, t.detail.opacity)
      ), this.dispatchEvent(
        new CustomEvent("change", {
          bubbles: !0,
          detail: { color: t.detail.color, opacity: t.detail.opacity }
        })
      ));
    });
    O(this, aa, (t) => {
      t.stopPropagation(), this.dispatchEvent(
        new CustomEvent(t.type, { bubbles: !0, composed: !0 })
      );
    });
  }
  get value() {
    const t = u(this, Q, Za).call(this);
    if (!t) return "0% 0%";
    const { px: i, py: s } = u(this, Q, Go).call(this, t.getBoundingClientRect());
    return `${Math.round(i * 100)}% ${Math.round(s * 100)}%`;
  }
  set value(t) {
    this.setAttribute("value", t ?? "0% 0%");
  }
  connectedCallback() {
    u(this, Q, Ov).call(this), u(this, Q, bv).call(this), u(this, Q, mv).call(this), this.addEventListener("click", l(this, zd)), document.addEventListener("pointerdown", l(this, _d)), document.addEventListener("keydown", l(this, Fd));
    const t = this.getAttribute("value");
    t && u(this, Q, Qp).call(this, t), l(this, Q, Qs) && u(this, Q, Ip).call(this);
  }
  disconnectedCallback() {
    u(this, Q, vv).call(this), u(this, Q, kv).call(this), u(this, Q, Sv).call(this), u(this, Q, CA).call(this), l(this, Ii) && (l(this, Ii).remove(), g(this, Ii, null)), this.removeEventListener("click", l(this, zd)), document.removeEventListener("pointerdown", l(this, _d)), document.removeEventListener("keydown", l(this, Fd));
  }
  select() {
    this.hasAttribute("disabled") || this.setAttribute("selected", "");
  }
  deselect() {
    this.removeAttribute("selected");
  }
  attributeChangedCallback(t, i, s) {
    t === "color" && (!s || s === "false" || s === "true" ? this.style.removeProperty("--fill") : this.style.setProperty("--fill", s), l(this, Me) && l(this, Q, Qs) === "color" && s && l(this, Me).setAttribute("value", s), u(this, Q, wv).call(this)), t === "drag" && u(this, Q, bv).call(this), t === "hit-area" && u(this, Q, mv).call(this), t === "selected" && u(this, Q, Av).call(this), (t === "selected" || t === "disabled" || t === "type" || t === "tip" || t === "aria-label" || t === "aria-labelledby") && u(this, Q, Ov).call(this), t === "value" && !l(this, ic) && !l(this, ko) && u(this, Q, Qp).call(this, s), t === "tip" && (u(this, Q, kv).call(this), l(this, Q, Qs) && (u(this, Q, Sv).call(this), u(this, Q, Ip).call(this)));
  }
  showColorTip() {
    if (l(this, Q, Qs)) {
      if (l(this, Me)) {
        l(this, Me).style.display = "";
        return;
      }
      u(this, Q, Ip).call(this);
    }
  }
  hideColorTip() {
    l(this, Me) && (l(this, Me).style.display = "none");
  }
}
ko = new WeakMap(), yr = new WeakMap(), In = new WeakMap(), ic = new WeakMap(), Me = new WeakMap(), ni = new WeakMap(), Ys = new WeakMap(), Ii = new WeakMap(), Q = new WeakSet(), Qs = function() {
  const t = (this.getAttribute("tip") || "").trim().toLowerCase();
  return t === "color" || t === "add" || t === "remove" ? t : null;
}, Pp = function() {
  return !this.hasAttribute("data-no-color-picker");
}, xu = function() {
  const t = this.getAttribute("drag");
  return t !== null && t !== "false";
}, wu = function() {
  const t = (this.getAttribute("drag-axes") || "x,y").toLowerCase();
  return { x: t.includes("x"), y: t.includes("y") };
}, mA = function() {
  const t = this.getAttribute("drag-snapping");
  if (t === null) return "false";
  const i = t.trim().toLowerCase();
  return i === "modifier" ? "modifier" : i === "" || i === "true" ? "true" : "false";
}, bA = function(t) {
  const i = l(this, Q, mA);
  return i === "true" ? !0 : i === "modifier" ? !!t : !1;
}, gv = function(t) {
  return t < 0.1 ? 0 : t > 0.9 ? 1 : t > 0.4 && t < 0.6 ? 0.5 : t;
}, OA = function(t, i) {
  if (Math.abs(t - i) < 0.1) {
    const r = (t + i) / 2;
    return { x: r, y: r };
  }
  return Math.abs(1 - t - i) < 0.1 ? { x: t, y: 1 - t } : { x: t, y: i };
}, Za = function() {
  const t = this.getAttribute("drag-surface");
  return !t || t === "parent" ? this.parentElement : this.closest(t);
}, vA = function(t) {
  const i = t == null ? "" : String(t).trim();
  if (!i) return { xPct: 0, yPct: 0 };
  const s = i.split(/[\s,]+/).filter(Boolean), r = (h) => {
    if (!h) return 0;
    const c = h.includes("px"), d = h.includes("%"), f = parseFloat(h.replace(/[%px]/g, ""));
    return Number.isFinite(f) ? c ? { px: f } : d || Math.abs(f) > 1 ? Math.max(0, Math.min(100, f)) : Math.max(0, Math.min(100, f * 100)) : 0;
  }, o = r(s[0]), a = r(s[1] ?? s[0]);
  return { xToken: o, yToken: a };
}, Qp = function(t) {
  const i = u(this, Q, Za).call(this);
  if (!i) return;
  const { xToken: s, yToken: r } = u(this, Q, vA).call(this, t), o = i.getBoundingClientRect(), a = (d, f) => d && typeof d == "object" && "px" in d ? Math.max(0, Math.min(f, d.px)) : null, h = (d) => `${typeof d == "number" ? d : 0}%`, c = l(this, Q, wu);
  if (u(this, Q, Tp).call(this, c), c.x) {
    const d = a(s, o.width);
    this.style.left = d === null ? h(s) : `${Math.round(d)}px`;
  }
  if (c.y) {
    const d = a(r, o.height);
    this.style.top = d === null ? h(r) : `${Math.round(d)}px`;
  }
}, Tp = function(t = l(this, Q, wu)) {
  this.style.setProperty(
    "--fig-handle-position-translate",
    `${t.x ? "-50%" : "0"} ${t.y ? "-50%" : "0"}`
  );
}, Ep = function() {
  g(this, ic, !0), this.setAttribute("value", this.value), g(this, ic, !1);
}, yA = function() {
  return this.getAttribute("hit-area-mode") || "handle";
}, xA = function() {
  const t = this.getAttribute("hit-area");
  if (!t) return null;
  const i = t.trim().split(/\s+/);
  let s = 0, r = 0, o = !1;
  const a = [];
  for (const h of i) {
    if (h === "circle") {
      o = !0;
      continue;
    }
    const c = parseFloat(h);
    Number.isFinite(c) && a.push(c);
  }
  if (a.length >= 2)
    s = a[0], r = a[1];
  else if (a.length === 1)
    s = a[0], r = a[0];
  else return null;
  return { vPad: s, hPad: r, circle: o };
}, mv = function() {
  const t = u(this, Q, xA).call(this);
  if (!t) {
    l(this, Ii) && (l(this, Ii).remove(), g(this, Ii, null)), this.style.removeProperty("--fig-handle-hit-area-size");
    return;
  }
  if (!l(this, Ii)) {
    const i = document.createElement("div");
    i.classList.add("fig-handle-hit-area"), i.addEventListener("pointerdown", (s) => u(this, Q, wA).call(this, s)), this.prepend(i), g(this, Ii, i);
  }
  this.style.setProperty(
    "--fig-handle-hit-area-size",
    String(t.hPad * 2)
  ), t.circle ? l(this, Ii).style.borderRadius = "50%" : l(this, Ii).style.borderRadius = "inherit";
}, wA = function(t) {
  this.hasAttribute("disabled") || t.target === l(this, Ii) && (l(this, Q, yA) === "delegate" ? (t.preventDefault(), t.stopPropagation(), this.dispatchEvent(
    new CustomEvent("hitareadown", {
      bubbles: !0,
      detail: { originalEvent: t }
    })
  )) : u(this, Q, yv).call(this, t));
}, zd = new WeakMap(), _d = new WeakMap(), Fd = new WeakMap(), SA = function(t) {
  if (this.hasAttribute("disabled")) return !1;
  const i = u(this, Q, Za).call(this);
  if (!i) return !1;
  const s = i.getBoundingClientRect();
  if (s.width <= 0 || s.height <= 0) return !1;
  const r = l(this, Q, wu), o = u(this, Q, Go).call(this, s), a = t.shiftKey ? 0.1 : 0.01;
  let h = o.px, c = o.py;
  switch (t.key) {
    case "ArrowLeft":
      if (!r.x) return !1;
      h -= a;
      break;
    case "ArrowRight":
      if (!r.x) return !1;
      h += a;
      break;
    case "ArrowUp":
      if (!r.y) return !1;
      c -= a;
      break;
    case "ArrowDown":
      if (!r.y) return !1;
      c += a;
      break;
    case "Home":
      r.x && (h = 0), r.y && (c = 0);
      break;
    case "End":
      r.x && (h = 1), r.y && (c = 1);
      break;
    default:
      return !1;
  }
  h = Math.max(0, Math.min(1, h)), c = Math.max(0, Math.min(1, c)), u(this, Q, Tp).call(this, r), r.x && (this.style.left = `${Math.round(h * s.width)}px`), r.y && (this.style.top = `${Math.round(c * s.height)}px`), u(this, Q, Ep).call(this);
  const d = {
    ...u(this, Q, Go).call(this, s),
    shiftKey: t.shiftKey,
    keyboard: !0
  };
  return this.dispatchEvent(new CustomEvent("input", { bubbles: !0, detail: d })), this.dispatchEvent(new CustomEvent("change", { bubbles: !0, detail: d })), !0;
}, bv = function() {
  l(this, Q, xu) && !l(this, In) ? (g(this, In, (t) => u(this, Q, yv).call(this, t)), this.addEventListener("pointerdown", l(this, In))) : !l(this, Q, xu) && l(this, In) && u(this, Q, vv).call(this);
}, Ov = function() {
  const t = this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false", i = this.hasAttribute("selected") && this.getAttribute("selected") !== "false";
  if (this.hasAttribute("role") || this.setAttribute("role", "button"), this.hasAttribute("tabindex") ? t && this.setAttribute("tabindex", "-1") : this.setAttribute("tabindex", t ? "-1" : "0"), this.setAttribute("aria-disabled", t ? "true" : "false"), this.setAttribute("aria-pressed", i ? "true" : "false"), !this.hasAttribute("aria-label") && !this.hasAttribute("aria-labelledby")) {
    const s = l(this, Q, Qs) || this.getAttribute("type") || "handle";
    this.setAttribute(
      "aria-label",
      s === "color" ? "Color handle" : s === "add" ? "Add handle" : s === "remove" ? "Remove handle" : "Handle"
    );
  }
}, vv = function() {
  l(this, In) && (this.removeEventListener("pointerdown", l(this, In)), g(this, In, null)), g(this, ko, !1);
}, yv = function(t) {
  if (!l(this, Q, xu) || this.hasAttribute("disabled")) return;
  t.preventDefault();
  const i = u(this, Q, Za).call(this);
  if (!i) return;
  g(this, ko, !0);
  const s = l(this, Q, wu);
  let r = null;
  const o = this.getBoundingClientRect(), a = o.left + o.width / 2, h = o.top + o.height / 2, c = t.clientX - a, d = t.clientY - h, f = t.clientX, p = t.clientY, m = 3, b = (x, k, A = !1) => {
    const I = i.getBoundingClientRect();
    r = I;
    const C = u(this, Q, Go).call(this, I), T = x - c - I.left, Z = k - d - I.top, et = Math.max(0, Math.min(I.width, T)), K = Math.max(0, Math.min(I.height, Z));
    let gt = I.width > 0 ? s.x ? et / I.width : C.px : 0.5, mt = I.height > 0 ? s.y ? K / I.height : C.py : 0.5;
    if (u(this, Q, bA).call(this, A) && (s.x && (gt = u(this, Q, gv).call(this, gt)), s.y && (mt = u(this, Q, gv).call(this, mt)), s.x && s.y)) {
      const tt = u(this, Q, OA).call(this, gt, mt);
      gt = tt.x, mt = tt.y;
    }
    u(this, Q, Tp).call(this, s), s.x && (this.style.left = `${Math.round(Math.max(0, Math.min(I.width, gt * I.width)))}px`), s.y && (this.style.top = `${Math.round(Math.max(0, Math.min(I.height, mt * I.height)))}px`);
  }, v = (x) => {
    if (l(this, ko)) {
      if (!l(this, yr)) {
        const k = x.clientX - f, A = x.clientY - p;
        if (k * k + A * A < m * m) return;
        u(this, Q, PA).call(this), this.classList.add("dragging"), this.style.cursor = "grabbing", this.hasAttribute("selected") || this.select();
      }
      g(this, yr, !0), b(x.clientX, x.clientY, x.shiftKey), this.dispatchEvent(
        new CustomEvent("input", {
          bubbles: !0,
          detail: {
            ...u(this, Q, Go).call(this, r),
            shiftKey: x.shiftKey
          }
        })
      );
    }
  }, y = (x) => {
    if (g(this, ko, !1), this.style.cursor = "", this.classList.remove("dragging"), window.removeEventListener("pointermove", v), window.removeEventListener("pointerup", y), l(this, yr)) {
      b(x.clientX, x.clientY, x.shiftKey), u(this, Q, Ep).call(this), u(this, Q, Qp).call(this, this.getAttribute("value")), this.dispatchEvent(
        new CustomEvent("change", {
          bubbles: !0,
          detail: u(this, Q, Go).call(this, r)
        })
      );
      const k = (A) => {
        A.stopPropagation(), A.preventDefault();
      };
      this.addEventListener("click", k, {
        capture: !0,
        once: !0
      });
    } else
      u(this, Q, Ep).call(this);
    g(this, yr, !1);
  };
  window.addEventListener("pointermove", v), window.addEventListener("pointerup", y);
}, Lp = function(t = this.getAttribute("color")) {
  const i = { color: "#D9D9D9", opacity: 100 }, s = String(t || "").trim();
  if (!s) return i;
  const r = (a) => {
    const h = a.replace("#", "").trim();
    if (h.length === 3 || h.length === 4) {
      const [c, d, f, p] = h;
      return {
        color: `#${c}${c}${d}${d}${f}${f}`.toUpperCase(),
        opacity: p ? Math.round(parseInt(`${p}${p}`, 16) / 255 * 100) : 100
      };
    }
    return h.length === 6 || h.length === 8 ? {
      color: `#${h.slice(0, 6)}`.toUpperCase(),
      opacity: h.length === 8 ? Math.round(parseInt(h.slice(6, 8), 16) / 255 * 100) : 100
    } : i;
  }, o = (a, h, c) => {
    const d = (f) => Math.max(0, Math.min(255, Math.round(Number(f)))).toString(16).padStart(2, "0");
    return `#${d(a)}${d(h)}${d(c)}`.toUpperCase();
  };
  if (s.startsWith("#")) return r(s);
  try {
    const { ctx: a } = q0(1, 1);
    a.fillStyle = "#000000", a.fillStyle = s;
    const h = a.fillStyle;
    if (h.startsWith("#")) return r(h);
    const c = h.match(
      /rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?/i
    );
    if (c)
      return {
        color: o(c[1], c[2], c[3]),
        opacity: c[4] !== void 0 ? Math.round(parseFloat(c[4]) * 100) : 100
      };
  } catch {
  }
  return i;
}, xv = function() {
  const { color: t, opacity: i } = u(this, Q, Lp).call(this);
  return JSON.stringify(
    i < 100 ? { type: "solid", color: t, opacity: i } : { type: "solid", color: t }
  );
}, wv = function() {
  l(this, ni) && l(this, ni).setAttribute("value", u(this, Q, xv).call(this));
}, kA = function() {
  if (!Ba()) return null;
  if (l(this, ni)) return l(this, ni);
  const t = document.createElement("fig-fill-picker");
  t.setAttribute("mode", "solid"), t.setAttribute("alpha", "true"), t.setAttribute("dialog-offset", "8 8"), t.setAttribute("value", u(this, Q, xv).call(this)), t.anchorElement = this;
  const i = document.createElement("span");
  return i.hidden = !0, t.appendChild(i), t.addEventListener("input", l(this, qd)), t.addEventListener("change", l(this, Nd)), t.addEventListener("close", l(this, Vd)), this.appendChild(t), g(this, ni, t), t;
}, Mp = function() {
  if (this.hasAttribute("disabled")) return;
  const t = u(this, Q, kA).call(this);
  if (!t) {
    u(this, Q, $A).call(this);
    return;
  }
  this.setAttribute("selected", ""), u(this, Q, wv).call(this), t.open();
}, Sv = function() {
  l(this, ni) && (l(this, ni).removeEventListener("input", l(this, qd)), l(this, ni).removeEventListener("change", l(this, Nd)), l(this, ni).removeEventListener("close", l(this, Vd)), l(this, ni).close(), l(this, ni).remove(), g(this, ni, null), this.removeAttribute("selected"));
}, AA = function() {
  if (l(this, Ys)) return l(this, Ys);
  const t = document.createElement("input");
  return t.type = "color", t.tabIndex = -1, t.setAttribute("aria-hidden", "true"), t.style.position = "fixed", t.style.inlineSize = "1px", t.style.blockSize = "1px", t.style.opacity = "0", t.style.pointerEvents = "none", t.addEventListener("input", l(this, Bd)), t.addEventListener("change", l(this, jd)), this.appendChild(t), g(this, Ys, t), t;
}, $A = function() {
  const t = u(this, Q, AA).call(this), { color: i } = u(this, Q, Lp).call(this);
  t.value = i, this.setAttribute("selected", ""), t.click();
}, CA = function() {
  l(this, Ys) && (l(this, Ys).removeEventListener("input", l(this, Bd)), l(this, Ys).removeEventListener("change", l(this, jd)), l(this, Ys).remove(), g(this, Ys, null));
}, PA = function() {
  this.getAttribute("type") === "color" && l(this, ni)?.close();
}, Ip = function() {
  const t = l(this, Q, Qs);
  if (!t || l(this, Me)) return;
  const i = document.createElement("fig-color-tip");
  t === "add" || t === "remove" ? i.setAttribute("control", t) : (i.setAttribute("value", this.getAttribute("color") || "#D9D9D9"), i.setAttribute("alpha", "true")), i.addEventListener("input", l(this, Yd)), i.addEventListener("change", l(this, Wd)), i.addEventListener("add", l(this, aa)), i.addEventListener("remove", l(this, aa)), this.appendChild(i), g(this, Me, i), u(this, Q, Av).call(this);
}, kv = function() {
  l(this, Me) && (l(this, Me).removeEventListener("input", l(this, Yd)), l(this, Me).removeEventListener("change", l(this, Wd)), l(this, Me).removeEventListener("add", l(this, aa)), l(this, Me).removeEventListener("remove", l(this, aa)), l(this, Me).remove(), g(this, Me, null));
}, Av = function() {
  if (!l(this, Me) || l(this, Q, Qs) !== "color") return;
  const t = this.hasAttribute("selected") && this.getAttribute("selected") !== "false";
  l(this, Me).toggleAttribute("selected", t);
}, Wo = function(t, i) {
  if (i === void 0 || i >= 100) return t;
  const { r: s, g: r, b: o } = rc(t);
  return `rgba(${s}, ${r}, ${o}, ${i / 100})`;
}, $v = function(t) {
  if (!t?.color) return null;
  const i = t.opacity !== void 0 ? t.opacity : t.alpha !== void 0 ? Math.round(t.alpha * 100) : void 0;
  return { color: t.color, opacity: i };
}, qd = new WeakMap(), Nd = new WeakMap(), Cv = function(t) {
  const { opacity: i } = u(this, Q, Lp).call(this);
  return i < 100 ? { color: t, opacity: i } : { color: t };
}, Bd = new WeakMap(), jd = new WeakMap(), Vd = new WeakMap(), Yd = new WeakMap(), Wd = new WeakMap(), aa = new WeakMap(), Go = function(t) {
  const i = t || u(this, Q, Za).call(this)?.getBoundingClientRect();
  if (!i) return { x: 0, y: 0, px: 0, py: 0 };
  const s = this.getBoundingClientRect(), r = this.offsetWidth / 2, o = this.offsetHeight / 2, a = s.left - i.left, h = s.top - i.top, c = a + r, d = h + o, f = i.width > 0 ? c / i.width : 0, p = i.height > 0 ? d / i.height : 0;
  return { x: a, y: h, px: f, py: p };
}, zt(gA, "observedAttributes", [
  "color",
  "selected",
  "disabled",
  "drag",
  "drag-surface",
  "drag-axes",
  "drag-snapping",
  "value",
  "type",
  "tip",
  "hit-area",
  "hit-area-mode",
  "aria-label",
  "aria-labelledby"
]);
customElements.define("fig-handle", gA);
var Gd, Pv;
class DQ extends HTMLElement {
  constructor() {
    super(...arguments);
    O(this, Gd);
  }
  static get observedAttributes() {
    return ["value", "disabled"];
  }
  get value() {
    return this.getAttribute("value") || "";
  }
  set value(t) {
    this.setAttribute("value", t ?? "");
  }
  connectedCallback() {
    this.hasAttribute("role") || this.setAttribute("role", "menuitem"), this.hasAttribute("tabindex") || this.setAttribute("tabindex", "-1"), u(this, Gd, Pv).call(this);
  }
  attributeChangedCallback(t, i, s) {
    i !== s && t === "disabled" && u(this, Gd, Pv).call(this);
  }
}
Gd = new WeakSet(), Pv = function() {
  this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false" ? (this.setAttribute("aria-disabled", "true"), this.setAttribute("tabindex", "-1")) : (this.removeAttribute("aria-disabled"), this.hasAttribute("tabindex") || this.setAttribute("tabindex", "-1"));
};
customElements.define("fig-menu-item", DQ);
class ZQ extends HTMLElement {
  connectedCallback() {
    this.hasAttribute("role") || this.setAttribute("role", "separator");
  }
}
customElements.define("fig-menu-separator", ZQ);
var Qt, Rt, Ao, ha, sc, Ws, nc, Gs, xt, Qv, QA, TA, EA, LA, MA, Rp, Dp, Uo, Tv, IA, RA, DA, ZA, Ev, Lv, XA;
class XQ extends HTMLElement {
  constructor() {
    super();
    O(this, xt);
    O(this, Qt, null);
    O(this, Rt, null);
    O(this, Ao, null);
    O(this, ha);
    O(this, sc);
    O(this, Ws);
    O(this, nc);
    O(this, Gs, -1);
    g(this, ha, u(this, xt, IA).bind(this)), g(this, sc, u(this, xt, RA).bind(this)), g(this, Ws, u(this, xt, DA).bind(this)), g(this, nc, u(this, xt, ZA).bind(this));
  }
  static get observedAttributes() {
    return ["position", "offset", "closedby", "disabled", "open"];
  }
  get value() {
    return this.getAttribute("value") || "";
  }
  set value(t) {
    this.setAttribute("value", t ?? "");
  }
  get open() {
    return this.hasAttribute("open") && this.getAttribute("open") !== "false";
  }
  set open(t) {
    t ? this.setAttribute("open", "") : this.removeAttribute("open");
  }
  connectedCallback() {
    u(this, xt, Qv).call(this), u(this, xt, QA).call(this), u(this, xt, TA).call(this), u(this, xt, EA).call(this), u(this, xt, MA).call(this), u(this, xt, Tv).call(this), this.open && u(this, xt, Lv).call(this);
  }
  disconnectedCallback() {
    u(this, xt, LA).call(this), document.removeEventListener("keydown", l(this, Ws), !0), l(this, Ao) && (l(this, Ao).disconnect(), g(this, Ao, null)), l(this, Qt) && (l(this, Qt).removeEventListener("close", l(this, nc)), l(this, Qt).remove(), g(this, Qt, null));
  }
  attributeChangedCallback(t, i, s) {
    if (i !== s) {
      if (t === "open") {
        s === null || s === "false" ? u(this, xt, XA).call(this) : u(this, xt, Lv).call(this);
        return;
      }
      if (t === "disabled") {
        l(this, Rt) && (s !== null && s !== "false" ? l(this, Rt).setAttribute("disabled", "") : l(this, Rt).removeAttribute("disabled"));
        return;
      }
      l(this, Qt) && (t === "position" || t === "offset" || t === "closedby") && (s !== null ? l(this, Qt).setAttribute(t, s) : l(this, Qt).removeAttribute(t));
    }
  }
}
Qt = new WeakMap(), Rt = new WeakMap(), Ao = new WeakMap(), ha = new WeakMap(), sc = new WeakMap(), Ws = new WeakMap(), nc = new WeakMap(), Gs = new WeakMap(), xt = new WeakSet(), Qv = function() {
  g(this, Rt, this.querySelector("[fig-menu-trigger]") || this.querySelector(":scope > :not(fig-menu-item):not(fig-menu-separator)"));
}, QA = function() {
  g(this, Qt, document.createElement("dialog", { is: "fig-popup" })), l(this, Qt).setAttribute("is", "fig-popup"), l(this, Qt).setAttribute("theme", "menu"), l(this, Qt).setAttribute("role", "menu"), l(this, Qt).setAttribute("id", l(this, Qt).getAttribute("id") || Ss());
  const t = this.getAttribute("position") || "bottom left";
  l(this, Qt).setAttribute("position", t);
  const i = this.getAttribute("offset");
  i && l(this, Qt).setAttribute("offset", i);
  const s = this.getAttribute("closedby");
  s && l(this, Qt).setAttribute("closedby", s), l(this, Rt) && (l(this, Qt).anchor = l(this, Rt)), l(this, Qt).addEventListener("close", l(this, nc)), this.appendChild(l(this, Qt));
}, TA = function() {
  const t = Array.from(this.querySelectorAll(
    ":scope > fig-menu-item, :scope > fig-menu-separator"
  ));
  for (const i of t)
    l(this, Qt).appendChild(i);
}, EA = function() {
  this.addEventListener("keydown", l(this, Ws)), l(this, Rt) && (l(this, Rt).addEventListener("click", l(this, ha)), l(this, Rt).setAttribute("aria-haspopup", "menu"), l(this, Rt).setAttribute("aria-expanded", "false"), l(this, Rt).setAttribute("aria-controls", l(this, Qt).getAttribute("id"))), l(this, Qt) && (l(this, Qt).addEventListener("click", l(this, sc)), l(this, Qt).addEventListener("keydown", l(this, Ws)));
}, LA = function() {
  this.removeEventListener("keydown", l(this, Ws)), l(this, Rt) && l(this, Rt).removeEventListener("click", l(this, ha)), l(this, Qt) && (l(this, Qt).removeEventListener("click", l(this, sc)), l(this, Qt).removeEventListener("keydown", l(this, Ws)));
}, MA = function() {
  g(this, Ao, new MutationObserver((t) => {
    for (const i of t)
      for (const s of i.addedNodes)
        s.nodeType !== 1 || s === l(this, Qt) || ((s.tagName === "FIG-MENU-ITEM" || s.tagName === "FIG-MENU-SEPARATOR") && s.parentElement === this ? l(this, Qt).appendChild(s) : !l(this, Rt) && s.parentElement === this && (u(this, xt, Qv).call(this), l(this, Rt) && (l(this, Rt).addEventListener("click", l(this, ha)), l(this, Rt).setAttribute("aria-haspopup", "menu"), l(this, Rt).setAttribute("aria-expanded", "false"), l(this, Rt).setAttribute("aria-controls", l(this, Qt).getAttribute("id")), l(this, Qt).anchor = l(this, Rt), u(this, xt, Tv).call(this))));
  })), l(this, Ao).observe(this, { childList: !0 });
}, Rp = function() {
  return l(this, Qt) ? Array.from(l(this, Qt).querySelectorAll("fig-menu-item")).filter(
    (t) => !t.hasAttribute("disabled") || t.getAttribute("disabled") === "false"
  ) : [];
}, Dp = function() {
  const t = u(this, xt, Rp).call(this);
  if (!t.length) {
    g(this, Gs, -1);
    return;
  }
  const i = document.activeElement, s = t.findIndex(
    (r) => r === i || r.contains(i)
  );
  g(this, Gs, s >= 0 ? s : -1);
}, Uo = function(t) {
  const i = u(this, xt, Rp).call(this);
  if (!i.length) return;
  const s = (t + i.length) % i.length;
  g(this, Gs, s), i[s].focus();
}, Tv = function() {
  if (!l(this, Rt)) return;
  this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false" ? (l(this, Rt).setAttribute("disabled", ""), l(this, Rt).setAttribute("aria-disabled", "true"), l(this, Rt).setAttribute("aria-expanded", "false")) : (l(this, Rt).removeAttribute("disabled"), l(this, Rt).removeAttribute("aria-disabled"));
}, IA = function(t) {
  if (this.hasAttribute("disabled") && this.getAttribute("disabled") !== "false") return;
  t.stopPropagation();
  const i = l(this, Qt)?.matches?.(":open") ?? !1;
  this.open && !i && this.removeAttribute("open"), this.open && i ? this.open = !1 : this.open = !0;
}, RA = function(t) {
  const i = t.target.closest("fig-menu-item");
  i && (i.hasAttribute("disabled") && i.getAttribute("disabled") !== "false" || u(this, xt, Ev).call(this, i));
}, DA = function(t) {
  if (t.currentTarget === document && t.key !== "Escape" || t.currentTarget === this && l(this, Qt)?.contains(t.target)) return;
  if (!this.open || !l(this, Qt)?.matches?.(":open")) {
    l(this, Rt)?.contains(t.target) && (t.key === "ArrowDown" || t.key === "Enter" || t.key === " ") && (t.preventDefault(), this.open = !0, requestAnimationFrame(() => u(this, xt, Uo).call(this, 0)));
    return;
  }
  const i = u(this, xt, Rp).call(this);
  if (i.length)
    switch (t.key) {
      case "ArrowDown": {
        t.preventDefault(), u(this, xt, Dp).call(this), u(this, xt, Uo).call(this, l(this, Gs) + 1);
        break;
      }
      case "ArrowUp": {
        t.preventDefault(), u(this, xt, Dp).call(this), u(this, xt, Uo).call(this, l(this, Gs) - 1);
        break;
      }
      case "Home": {
        t.preventDefault(), u(this, xt, Uo).call(this, 0);
        break;
      }
      case "End": {
        t.preventDefault(), u(this, xt, Uo).call(this, i.length - 1);
        break;
      }
      case "Escape": {
        t.preventDefault(), this.open = !1, l(this, Rt)?.focus();
        break;
      }
      case "Enter":
      case " ": {
        u(this, xt, Dp).call(this);
        const s = i[l(this, Gs)];
        if (!s) return;
        t.preventDefault(), u(this, xt, Ev).call(this, s);
        break;
      }
    }
}, ZA = function() {
  this.hasAttribute("open") && this.removeAttribute("open"), l(this, Rt) && (l(this, Rt).setAttribute("aria-expanded", "false"), l(this, Rt).focus()), g(this, Gs, -1);
}, Ev = function(t) {
  const i = t.getAttribute("value") || t.textContent.trim();
  this.setAttribute("value", i), this.dispatchEvent(
    new CustomEvent("change", {
      detail: { value: i, item: t },
      bubbles: !0
    })
  ), this.open = !1;
}, Lv = function() {
  l(this, Qt) && (l(this, Qt).open = !0, document.addEventListener("keydown", l(this, Ws), !0), l(this, Rt) && l(this, Rt).setAttribute("aria-expanded", "true"), g(this, Gs, -1), requestAnimationFrame(() => {
    l(this, Rt)?.matches?.(":focus-visible") && u(this, xt, Uo).call(this, 0);
  }));
}, XA = function() {
  l(this, Qt) && (document.removeEventListener("keydown", l(this, Ws), !0), l(this, Qt).open = !1, l(this, Rt)?.setAttribute("aria-expanded", "false"));
};
customElements.define("fig-menu", XQ);

})();
