const express = require('express');
const axios = require('axios');
const dotenv = require('dotenv');
dotenv.config();

const app = express();

app.use(express.static("public"));

const country_key = process.env.COUNTRY_API_KEY;
const exchange_key = process.env.EXCHANGE_API_KEY;
const news_key = process.env.NEWS_API_KEY;

app.get('/api/user', async (req, res) => {
    try {
        const userResponse = await axios.get('https://randomuser.me/api/');
        const user = userResponse.data.results[0];

        const countryName = user.location.country;
        const countryResponse = await axios.get(`https://restcountries.com/v3.1/name/${countryName}`);
        const country = countryResponse.data[0];

        const countryCurrency = country.currencies
            ? Object.keys(country.currencies)[0]
            : null;
        const exchangeResponse = await axios.get(`https://v6.exchangerate-api.com/v6/${exchange_key}/latest/${countryCurrency}`);
        const exchange = {
            USD: exchangeResponse.data.conversion_rates.USD,
            KZT: exchangeResponse.data.conversion_rates.KZT
        };

        const countryCode = country.cca2.toLowerCase();
        const newsResponse = await axios.get(`https://newsapi.org/v2/top-headlines?q=${countryCode}&apiKey=${news_key}`);
        const newsArticles = newsResponse.data.articles.slice(0, 5).map(article => ({
            title: article.title,
            image: article.urlToImage || "N/A",
            description: article.description || "N/A",
            url: article.url
        }));

        const userData = {
            firstName: user.name.first,
            lastName: user.name.last,
            gender: user.gender,
            profilePicture: user.picture.large,
            age: user.dob.age,
            dateOfBirth: user.dob.date,
            city: user.location.city,
            fullAddress: `${user.location.street.number} ${user.location.street.name}`,
            countryName: country.name.official,
            countryCapital: country.capital ? country.capital[0] : "N/A",
            languages: country.languages
                ? Object.values(country.languages).join(", ")
                : "N/A",
            currencies: countryCurrency,
            nationalFlag: country.flags.png,
            exchangeUSD: exchange.USD,
            exchangeKZT: exchange.KZT,
            newsArticles: newsArticles
        }

        res.json(userData);
    } catch (error) {
        console.error(error.message);
    }
});

app.listen(3000);