const form = document.querySelector("#search-form");
const serviceInput = document.querySelector("#service-input");
const cityInput = document.querySelector("#city-input");
const feedback = document.querySelector("#search-feedback");

function searchService(service) {
  serviceInput.value = service;
  serviceInput.focus();
  feedback.textContent = "Catégorie sélectionnée. Tu peux préciser ta ville puis lancer la recherche.";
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

  feedback.textContent = `TROOV a bien compris ta recherche : « ${service} » à ${city}. Le répertoire local est encore en préparation : aucun professionnel n'est encore affiché.`;
});