# REST Countries API with Color Theme Switcher

## [Live Demo](https://dmitryulasau.github.io/rest-countries-api/)

## About the project

Some countries or territories may not have a capital city, so I need to handle cases like this when fetching and displaying data from the API. For example, Macau is a special administrative region rather than an independent country.

The same applies to currencies and languages. Some places may not have a currency (like Antarctica), while others may have multiple currencies or several official languages. I need to make sure my application handles these cases properly without causing errors or displaying incorrect information.

Each country needed its own details view, so I used a `data-country-code` attribute on every card and a single delegated click listener on the list. When a card is clicked, the code looks up that country and renders its details into one reusable dialog.

### Questions?

[Dmitry Ulasau](https://github.com/dmitryulasau)
