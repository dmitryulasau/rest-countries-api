export function searchCountries(countries, searchText) {
  const userInput = searchText.trim().toLowerCase();
  const result = [];

  for (const country of countries) {
    if (country.name.toLowerCase().includes(userInput)) {
      result.push(country);
    }
  }

  return result;
}

export function regionFilter(countries, region) {
  if (region === "") {
    return countries;
  }
  return countries.filter((country) => country.region === region);
}
