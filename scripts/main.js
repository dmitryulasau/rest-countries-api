import { getCountries } from "./api.js";
import { searchCountries, regionFilter } from "./search.js";

// const countries = await getCountries();
// console.log([...new Set(countries.map((country) => country.region))]);
// console.table(countries);

const list = document.getElementById("countries-list");
const loading = document.getElementById("loading");
const errorMessage = document.getElementById("error-message");
const searchInput = document.getElementById("search");
const regionSelect = document.getElementById("region-filter");

let allCountries = [];

function createCountryCard(country) {
  return `
        <li class="g-col-12 sm:g-col-6 md:g-col-4 xl:g-col-3">
            <a href="#" class="card shadow-sm country-card h-100 hover-lift">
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
                    <span>Capital: </span><span class="fw-normal">${country.capital}</span>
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
  let result = searchCountries(allCountries, searchInput.value);
  result = regionFilter(result, regionSelect.value);

  if (result.length === 0) {
    errorMessage.textContent = "No Countries Found";
  } else {
    errorMessage.textContent = "";
  }
  renderCountries(result);
}

async function main() {
  try {
    allCountries = await getCountries();
    renderCountries(allCountries);
    loading.classList.toggle("visually-hidden");

    searchInput.addEventListener("input", applyFilters);
    regionSelect.addEventListener("change", applyFilters);
  } catch (error) {
    errorMessage.textContent = "Could not load countries. Please try again later.";
  }
}

main();
