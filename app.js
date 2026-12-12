const form = document.querySelector("#search-form");
const serviceInput = document.querySelector("#service-input");
const cityInput = document.querySelector("#city-input");

function searchService(service) {
  serviceInput.value = service;
  serviceInput.focus();
  document.querySelector("#search-form").scrollIntoView({ behavior: "smooth", block: "center" });
}
document.querySelectorAll("[data-search]").forEach((item) => {
  item.addEventListener("click", () => searchService(item.dataset.search));
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const service = serviceInput.value.trim();
  const city = cityInput.value.trim();
  if (!service || !city) return;
  const subject = encodeURIComponent("Recherche TROOV : " + service);
  const body = encodeURIComponent("Bonjour, je recherche : " + service + "\nVille : " + city + "\n\nJe souhaite être informé du lancement de TROOV et des professionnels disponibles.");
  window.location.href = "mailto:contact@troov.fr?subject=" + subject + "&body=" + body;
});