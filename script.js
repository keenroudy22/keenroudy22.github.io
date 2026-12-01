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
