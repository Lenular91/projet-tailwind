// gestion du thème clair / sombre (seul JS du site)

const root = document.documentElement;
const storageKey = "theme";

// on prend le choix enregistré, sinon celui du système
function getPreferredTheme() {
  const savedTheme = localStorage.getItem(storageKey);
  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

// ajoute ou enlève la classe .dark et met à jour les boutons
function applyTheme(theme) {
  const isDark = theme === "dark";
  root.classList.toggle("dark", isDark);
  document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    button.setAttribute("aria-pressed", String(isDark));
  });
}

// appliqué tout de suite pour éviter un flash blanc au chargement
applyTheme(getPreferredTheme());

// une fois la page chargée, on branche le clic sur le bouton
document.addEventListener("DOMContentLoaded", () => {
  applyTheme(getPreferredTheme());

  document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const newTheme = root.classList.contains("dark") ? "light" : "dark";
      localStorage.setItem(storageKey, newTheme);
      applyTheme(newTheme);
    });
  });
});
