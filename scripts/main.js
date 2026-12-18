import { getCountries } from "./api.js";
import { searchCountries, regionFilter } from "./search.js";

const list = document.getElementById("countries-list");
const loading = document.getElementById("loading");
const errorMessage = document.getElementById("error-message");
const searchInput = document.getElementById("search");
const regionSelect = document.getElementById("region-filter");
const dialog = document.getElementById("invokerDialog");
const dialogTitle = document.getElementById("invokerDialogLabel");
const dialogBody = document.getElementById("dialogBody");
// XMAS
const christmasDialog = document.getElementById("christmasDialog");

let allCountries = [];

function createCountryCard(country) {
  return `
    <li class="g-col-12 sm:g-col-6 md:g-col-4 xl:g-col-3">
      <a href="#" class="card shadow-sm country-card h-100 hover-lift" data-country-code="${country.code}">
        <div class="card-body">
          <img src="${country.flag}" class="flag border-0" alt="Flag of ${country.name}" loading="lazy" />
          <h2 class="mt-2 mb-0 fw-bold">${country.name}</h2>
          <ul class="info-wrapper p-0 d-flex flex-column gap-3">
            <li class="card-text fg-2 fw-bold d-flex align-items-center gap-2">
              <svg class="icon-theme" aria-hidden="true"><use href="./assets/sprite.svg#icon-population" /></svg>
              <span>Population: </span><span class="fw-normal">${country.population.toLocaleString()}</span>
            </li>
            <li class="card-text fg-2 fw-bold d-flex align-items-center gap-2">
              <svg class="icon-theme" aria-hidden="true"><use href="./assets/sprite.svg#icon-region" /></svg>
              <span>Region: </span><span class="fw-normal">${country.region}</span>
            </li>
            <li class="card-text fg-2 fw-bold d-flex align-items-center gap-2">
              <svg class="icon-theme" aria-hidden="true"><use href="./assets/sprite.svg#icon-capital" /></svg>
              <span>Capital: </span>
              <span class="fw-normal">${country.capital}</span>
            </li>
          </ul>
        </div>
      </a>
    </li>
  `;
}

function renderCountries(countries) {
  let countryList = "";

  for (const country of countries) {
    countryList += createCountryCard(country);
  }

  list.innerHTML = countryList;
}

function applyFilters() {
  // XMAS
  if (searchInput.value.trim().toLowerCase() === "north pole") {
    if (!christmasDialog.open) christmasDialog.showModal();
    return;
  }

  let result = searchCountries(allCountries, searchInput.value);
  result = regionFilter(result, regionSelect.value);

  errorMessage.textContent = result.length === 0 ? "No Countries Found" : "";
  renderCountries(result);
}

// DIALOG
function renderCountryDetails(country) {
  dialogTitle.textContent = country.code;

  let borders = "<li>None</li>";

  if (country.borders && country.borders.length > 0) {
    borders = "";
    for (const code of country.borders) {
      const border = allCountries.find((item) => item.code === code);
      const name = border ? border.name : code;
      const emoji = border ? border.flagemoji : "";
      borders += `<li><button type="button" class="btn-solid theme-inverse hover-lift" data-border-code="${code}">${emoji} ${name}</button></li>`;
    }
  }

  dialogBody.innerHTML = `
    <div class="country-details">
    
      <img
        src="${country.flag}"
        class="country-details-flag align-self-center"
        alt="Flag of ${country.name}"
      />
  
      <div class="country-details-info">
        <h3 class="fw-bold mb-4">${country.name}</h3>

        <div class="country-details-grid">
          <div>
            <div class="detail"><span class="fw-bold fg-2">Native Name:</span> ${country.nativeName}</div>
            <div class="detail"><span class="fw-bold fg-2">Population:</span> ${country.population.toLocaleString()}</div>
            <div class="detail"><span class="fw-bold fg-2">Region:</span> ${country.region}</div>
            <div class="detail"><span class="fw-bold fg-2">Sub Region:</span> ${country.subregion}</div>
            <div class="detail"><span class="fw-bold fg-2">Capital:</span> ${country.capital}</div>
          </div>

          <div>
            <div class="detail"><span class="fw-bold fg-2">Top Level Domain:</span> ${country.domain}</div>
            <div class="detail"><span class="fw-bold fg-2">Currencies:</span> ${country.currency}</div>
            <div class="detail"><span class="fw-bold fg-2">Languages:</span> ${country.language}</div>
          </div>
        </div>

        <div class="d-flex align-items-center gap-2 flex-wrap">
          <span class="fw-bold fg-2">Border Countries:</span>
          <ul class="list-unstyled d-flex flex-wrap gap-2 mb-0">${borders}</ul>
        </div>
      </div>
    </div>
  `;

  if (!dialog.open) dialog.showModal();
  dialogBody.scrollTop = 0;
}

list.addEventListener("click", (event) => {
  const link = event.target.closest("[data-country-code]");
  if (!link) return;

  event.preventDefault();

  const country = allCountries.find((item) => item.code === link.dataset.countryCode);
  if (country) renderCountryDetails(country);
});

document.getElementById("closeDialogX").addEventListener("click", () => dialog.close());
document.getElementById("closeDialogBtn").addEventListener("click", () => dialog.close());

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

searchInput.addEventListener("input", applyFilters);
regionSelect.addEventListener("change", applyFilters);

dialogBody.addEventListener("click", (event) => {
  const button = event.target.closest("[data-border-code]");
  if (!button) return;

  const country = allCountries.find((item) => item.code === button.dataset.borderCode);
  if (country) renderCountryDetails(country);
});

document.getElementById("closeChristmas").addEventListener("click", () => christmasDialog.close());

christmasDialog.addEventListener("close", () => {
  searchInput.value = "";
  applyFilters();
});

// THEME
const themeToggle = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("theme") || "light";
document.documentElement.setAttribute("data-bs-theme", savedTheme);
themeToggle.checked = savedTheme === "dark";

themeToggle.addEventListener("change", () => {
  const theme = themeToggle.checked ? "dark" : "light";
  document.documentElement.setAttribute("data-bs-theme", theme);
  localStorage.setItem("theme", theme);
});

async function main() {
  try {
    allCountries = await getCountries();
    renderCountries(allCountries);
  } catch (error) {
    errorMessage.textContent = "Could not load countries. Please try again later.";
  } finally {
    loading.classList.add("visually-hidden");
  }
}

const song = document.getElementById("song");
const button = document.getElementById("music-toggle");

// Try autoplay
async function playMusic() {
  try {
    await song.play();
    button.textContent = "Pause music";
  } catch (error) {
    console.log("Autoplay was blocked. Waiting for user interaction.");
    button.textContent = "Play music";
  }
}

// Toggle music
button.addEventListener("click", async () => {
  if (song.paused) {
    await playMusic();
  } else {
    song.pause();
    button.textContent = "Play music";
  }
});

// Attempt autoplay when the page loads
playMusic();

main();
