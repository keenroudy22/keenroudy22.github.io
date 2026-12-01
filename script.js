document.documentElement.classList.add("js");
const nav = document.querySelector("#site-nav");
const menu = document.querySelector(".nav-toggle");
function closeMenu() { nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); }
menu.addEventListener("click", () => { const open = menu.getAttribute("aria-expanded") !== "true"; menu.setAttribute("aria-expanded", String(open)); nav.classList.toggle("open", open); });
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => { if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") { closeMenu(); menu.focus(); } });
document.querySelector("#year").textContent = new Date().getFullYear();

// Progressive enhancement: every stage remains readable without JavaScript.
const tablist = document.querySelector(".workflow-tabs");
const tabs = [...tablist.querySelectorAll("button")];
tablist.setAttribute("role", "tablist");
tablist.setAttribute("aria-label", "How I manage a client transition");
function selectStage(selected, focus = false) {
  tabs.forEach(tab => {
    const active = tab === selected;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    tab.classList.toggle("active", active);
    document.querySelector(`#panel-${tab.dataset.stage}`).hidden = !active;
  });
  if (focus) selected.focus();
}
tabs.forEach((tab, index) => {
  const panel = document.querySelector(`#panel-${tab.dataset.stage}`);
  tab.setAttribute("role", "tab"); tab.setAttribute("aria-controls", panel.id);
  panel.setAttribute("role", "tabpanel"); panel.setAttribute("aria-labelledby", tab.id); panel.tabIndex = 0;
  tab.addEventListener("click", () => selectStage(tab));
  tab.addEventListener("keydown", event => {
    let next;
    if (["ArrowRight", "ArrowDown"].includes(event.key)) next = (index + 1) % tabs.length;
    if (["ArrowLeft", "ArrowUp"].includes(event.key)) next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = tabs.length - 1;
    if (next !== undefined) { event.preventDefault(); selectStage(tabs[next], true); }
  });
});
selectStage(tabs[0]);
const copyButton = document.querySelector(".copy-email");
if (navigator.clipboard && window.isSecureContext) {
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    const status = document.querySelector("#copy-status");
    try { await navigator.clipboard.writeText("kar@keenroudy.com"); status.textContent = "Email copied."; }
    catch { status.textContent = "Select the email address to copy it, or click it to write a message."; }
  });
}
// Retire only the old root portfolio service worker, without touching project caches.
if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      const registration = await navigator.serviceWorker.getRegistration("/");
      const worker = registration?.active;
      if (registration?.scope === `${location.origin}/` && worker?.scriptURL === `${location.origin}/sw.js`) await registration.unregister();
    } catch { /* The page is fully functional without service worker access. */ }
  });
}

const terrain = document.querySelector(".terrain");
const controls = document.querySelector(".range-controls");
const targets = [...controls.querySelectorAll("button")];
const tee = { x: 164, y: 354 };
const yardsPerUnit = 150 / Math.hypot(333 - tee.x, 117 - tee.y);

function aimAt(x, y, preset) {
  terrain.querySelector(".aim").setAttribute("transform", `translate(${x} ${y})`);
  terrain.querySelector(".shot-line").setAttribute("d", `M164 354 L${x} ${y}`);
  document.querySelector("#yards").value = Math.round(Math.hypot(x - tee.x, y - tee.y) * yardsPerUnit);
  targets.forEach(button => button.setAttribute("aria-pressed", String(button === preset)));
}

controls.hidden = false;
targets.forEach(button => button.addEventListener("click", () => {
  aimAt(Number(button.dataset.x), Number(button.dataset.y), button);
}));
terrain.addEventListener("click", event => {
  const matrix = terrain.getScreenCTM();
  if (!matrix) return;
  const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
  aimAt(Math.max(18, Math.min(502, point.x)), Math.max(18, Math.min(442, point.y)));
});

const networkLab = document.querySelector(".signal-lab");
const layerControls = networkLab.querySelector(".layer-controls");
const layerNotes = {
  wifi: "An access point connects wireless devices to the local network.",
  switch: "A switch carries traffic between wired devices on the same local network.",
  gateway: "The gateway routes traffic from the local network to other networks, including the internet."
};
layerControls.hidden = false;
layerControls.addEventListener("click", event => {
  const selected = event.target.closest("button[data-layer]");
  if (!selected) return;
  networkLab.dataset.layer = selected.dataset.layer;
  networkLab.querySelector(".layer-note").textContent = layerNotes[selected.dataset.layer];
  layerControls.querySelectorAll("button").forEach(button => {
    button.setAttribute("aria-pressed", String(button === selected));
  });
});
