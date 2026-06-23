const main = document.getElementById("section");
const form = document.getElementById("form");
const search = document.getElementById("query");

const SEARCHAPI = "https://api.tvmaze.com/search/shows?q=";

returnMovies(SEARCHAPI);

function returnMovies(url) {

    main.innerHTML = "";

    fetch(url)
        .then(res => res.json())
        .then(data => {

            data.forEach(element => {

                const div_card = document.createElement('div');
                const div_column = document.createElement('div');
                const image = document.createElement('img');
                const title = document.createElement('h3');
                const center = document.createElement('center');

                div_card.classList.add('card');
                div_column.classList.add('column');
                image.classList.add('thumbnail');

                title.innerHTML = element.show.name;

                if (element.show.image) {
                    image.src = element.show.image.medium;
                } else {
                    image.src = "https://via.placeholder.com/300x350?text=No+Image";
                }

                center.appendChild(image);
                div_card.appendChild(center);
                div_card.appendChild(title);
                div_column.appendChild(div_card);

                main.appendChild(div_column);
            });

        })
        .catch(err => console.error(err));
}

// Search functionality
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const searchItem = search.value.trim();

    if (searchItem) {
        returnMovies(
            `https://api.tvmaze.com/search/shows?q=${searchItem}`
        );

        search.value = "";
    }
});