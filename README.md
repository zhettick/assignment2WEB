# Random User Country Info App

This project is a Node.js web application that generates a random user and displays detailed information about the user, their country, currency exchange rates, and related news headlines.

## Project Structure
project/
- public/
  - index.html        `UI layout only`
  - button.js         `Core client-side logic`
- server.js             `Core server-side logic`
- .env                  `API keys`
- package.json
- README.md

## Setup Instructions

1. Install dependencies `npm install`
2. Create .env file
`COUNTRY_API_KEY=your_country_api_key
EXCHANGE_API_KEY=your_exchange_api_key
NEWS_API_KEY=your_news_api_key`
3. Start the server `nodemon server.js`
4. Open in browser http://localhost:3000

⸻

## APIs Used

1. Random User API

URL: `https://randomuser.me/api/`

Purpose: Generate a random user profile.

Used fields:
 - Name
 - Gender
 - Date of birth
 - Country
 - Profile picture
 - Address

⸻

2. REST Countries API
   
*Initially, the project was planned to use the CountryLayer API to retrieve country-related information. However, during development it was discovered that this API did not provide all the required data fields in a consistent and reliable way (such as complete language lists, currency details, and flag images for all countries).*

URL: `https://restcountries.com/v3.1/name/${countryName}`

Purpose: Retrieve country details based on user location.

Used fields:
 - Official country name
 - Capital city
 - Languages
 - Currency
 - National flag
 - Country code

⸻

3. ExchangeRate API

URL: `https://v6.exchangerate-api.com/v6/${exchange_key}/latest/${countryCurrency}`

Purpose: Retrieve currency exchange rates.

Displayed rates:
 - Local currency → USD
 - Local currency → KZT

⸻

4. News API

URL: `https://newsapi.org/v2/top-headlines?q=${countryCode}&apiKey=${news_key}`

Purpose: Fetch news headlines related to the user’s country.

Filtering logic:
 - Country based articles
 - Top 5 headlines
 - Each headline includes:
 - Title
 - Image (if available)
 - Short description
 - Source URL

⸻

## Design Decisions
 - Bootstrap cards used for consistent layout
 - News articles rendered dynamically to support variable data
 - Conditions for missing data
 - Server-side API calls