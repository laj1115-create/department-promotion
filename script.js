const tabButtons = [...document.querySelectorAll("[data-tab]")];
const tabPanels = [...document.querySelectorAll("[data-panel]")];

function activateTab(name, moveFocus = false) {
  tabButtons.forEach((button) => {
    const active = button.dataset.tab === name;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", String(active));
    button.tabIndex = active ? 0 : -1;
    if (active && moveFocus) button.focus();
  });

  tabPanels.forEach((panel) => {
    panel.hidden = panel.dataset.panel !== name;
  });
}

tabButtons.forEach((button, index) => {
  button.addEventListener("click", () => activateTab(button.dataset.tab));
  button.addEventListener("keydown", (event) => {
    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabButtons.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabButtons.length) % tabButtons.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = tabButtons.length - 1;
    else return;
    event.preventDefault();
    activateTab(tabButtons[nextIndex].dataset.tab, true);
  });
});

document.querySelectorAll("[data-open-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    activateTab(button.dataset.openTab);
    document.querySelector(".content-wrap").scrollIntoView({ behavior: "smooth" });
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();


// Admission popup: expires at 00:00 KST on January 14, 2027.
(() => {
  const popup = document.getElementById("admission-popup");
  if (!popup) return;
  const expires = Date.parse("2027-01-14T00:00:00+09:00");
  const key = "khcu-admission-popup-20270113";
  const koreaDay = () => new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit"
  }).format(new Date());
  let dismissed = false;
  try { dismissed = localStorage.getItem(key) === koreaDay(); } catch (_) {}
  if (Date.now() < expires && !dismissed) popup.showModal();
  document.getElementById("admission-close").addEventListener("click", () => popup.close());
  document.getElementById("admission-hide-today").addEventListener("click", () => {
    try { localStorage.setItem(key, koreaDay()); } catch (_) {}
    popup.close();
  });
  popup.addEventListener("click", event => {
    if (event.target === popup) {
      const r = popup.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) popup.close();
    }
  });
  if (Date.now() < expires) setTimeout(() => popup.close(), Math.min(expires - Date.now(), 2147483647));
})();
