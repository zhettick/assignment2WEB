
document.getElementById('generateBtn').addEventListener('click', () => {
    fetch('/api/user')
        .then(res => res.json())
        .then(data => {
            document.getElementById('profilePicture').src = data.profilePicture;
            document.getElementById('fullName').textContent = data.firstName + " " + data.lastName;
            document.getElementById('gender').textContent = data.gender;
            document.getElementById('age').textContent = data.age;
            document.getElementById('dateOfBirth').textContent = new Date(data.dateOfBirth).toLocaleDateString();
            document.getElementById('city').textContent = data.city
            document.getElementById('fullAddress').textContent = data.fullAddress;
            document.getElementById('countryName').textContent = data.countryName;
            document.getElementById('countryCapital').textContent = data.countryCapital;
            document.getElementById('languages').textContent = data.languages;
            document.getElementById('currencies').textContent = data.currencies;
            document.getElementById('nationalFlag').src = data.nationalFlag;
            document.getElementById('exchangeUSD').textContent = "1 " + data.currencies + " = " + data.exchangeUSD + " USD";
            document.getElementById('exchangeKZT').textContent = "1 " + data.exchangeKZT + " = " + data.exchangeKZT + " KZT";
            document.getElementById('newsCountry').textContent = data.countryName;

            const newsContainer = document.getElementById("newsContainer");
            newsContainer.innerHTML = "";

            data.newsArticles.forEach(article => {
                const card = document.createElement("div");
                card.className = "card mb-4 mx-auto";
                card.style.width = "30rem";
                card.style.backgroundColor = "#bbc79d";

                card.innerHTML = `
                    ${article.image ? `<img src="${article.image}" class="card-img-top">` : ""}
                    <div class="card-body">
                        <h5 class="card-title">${article.title}</h5>
                        <p class="card-text">${article.description}</p>
                        <a href="${article.url}" target="_blank" class="btn btn-dark">Read more</a>
                    </div>`;

                newsContainer.appendChild(card);
            });
        })
        .catch(err => console.error(err));
});