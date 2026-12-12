const form = document.querySelector("#search-form");
const serviceInput = document.querySelector("#service-input");
const cityInput = document.querySelector("#city-input");
const feedback = document.querySelector("#search-feedback");

function searchService(service) {
  serviceInput.value = service;
  serviceInput.focus();
  form.scrollIntoView({ behavior: "smooth", block: "center" });
}
document.querySelectorAll("[data-search]").forEach((item) => {
  item.addEventListener("click", () => searchService(item.dataset.search));
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const service = serviceInput.value.trim();
  const city = cityInput.value.trim();
  if (!service || !city) {
    feedback.textContent = "Indique un service et une ville pour continuer.";
    return;
  }
  feedback.textContent = `Merci ! Ta recherche « ${service} » à ${city} est bien prise en compte visuellement. Le répertoire des professionnels n'est pas encore ouvert : aucun résultat réel ne peut être affiché pour le moment.`;
});