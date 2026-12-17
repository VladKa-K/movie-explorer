import getMovies from "./moviesApi.js";
import createCard from "./movieCard.js";

export default function createCatalog() {

    return getMovies().then(moviesObj => {
        console.log(moviesObj)
        const moviesArr = moviesObj.results;
        const catalog = document.querySelector('.js--catalog');
        const cardTemplate = document.querySelector('.js--movie-card-temp');

        moviesArr.forEach(movie => {
            catalog.appendChild(createCard(movie, cardTemplate));
        });
    })
    .catch(error => {
        console.error(error.message);
    });
}