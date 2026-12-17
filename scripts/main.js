import { getCountries } from "./api.js";

const countries = await getCountries();

// console.log([...new Set(countries.map((country) => country.region))]);
console.table(countries);
