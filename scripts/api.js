const url = "https://countries.dev/countries";

function countryData(country) {
  return {
    flag: country.flags.svg,
    flagemoji: country.flag,
    name: country.name,
    nativeName: country.nativeName,
    population: country.population,
    region: country.region,
    subregion: country.subregion,
    capital: country.capital || "N/A",
    domain: country.topLevelDomain[0],
    currency: country.currencies ? country.currencies.map((currency) => currency.name) : [],
    language: country.languages.map((language) => language.name),
    code: country.alpha3Code,
    borders: country.borders || [],
  };
}

export async function getCountries() {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Error loading data: ${response.status}`);
    }
    const data = await response.json();

    // console.table(data.map((country) => countryData(country)));

    return data.map((country) => countryData(country));
  } catch (error) {
    console.error(error);
    throw error;
  }
}
