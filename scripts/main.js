import { getCountries } from "./api.js";

const countries = await getCountries();

console.log(countries);
