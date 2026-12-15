const url = "https://countries.dev/countries";

export async function getCountries() {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Error loading data: ${response.status}`);
    }
    const data = await response.json();

    console.log(data);
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}
