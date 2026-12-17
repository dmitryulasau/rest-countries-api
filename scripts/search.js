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
