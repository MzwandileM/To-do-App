// Theme toggle
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

function labelThemeToggle() {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  themeToggle.querySelector("i").className =
    `bx bx-${next === "dark" ? "moon" : "sun"}`;
  themeToggle.setAttribute("aria-label", `Switch to ${next} mode`);
}

themeToggle.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch (e) {}
  labelThemeToggle();
});

labelThemeToggle();

// Delete confirmation: resolves to true only if "Delete" is chosen
const confirmModal = document.getElementById("confirmModal");

function confirmDelete(itemType) {
  document.getElementById("confirmTitle").textContent =
    `Delete this ${itemType}?`;
  confirmModal.returnValue = ""; // so Escape never reuses an earlier "confirm"
  confirmModal.showModal();
  return new Promise((resolve) => {
    confirmModal.addEventListener(
      "close",
      () => resolve(confirmModal.returnValue === "confirm"),
      { once: true },
    );
  });
}
