import getMovies from "./movies-api.js";
import createCard from "./movie-card.js";

export default async function createCatalog() {

    try {
        const moviesObj = await getMovies();
        const moviesArr = moviesObj.results;
        const catalog = document.querySelector('.js--catalog');
        const cardTemplate = document.querySelector('.js--movie-card-temp');
                
        moviesArr.forEach(movie => {
            catalog.appendChild(createCard(movie, cardTemplate));
        });
    } catch(error) {
        console.error(error.message);
    }


    // return getMovies().then(moviesObj => {
    //     console.log(moviesObj)
    //     const moviesArr = moviesObj.results;
    //     const catalog = document.querySelector('.js--catalog');
    //     const cardTemplate = document.querySelector('.js--movie-card-temp');

    //     moviesArr.forEach(movie => {
    //         catalog.appendChild(createCard(movie, cardTemplate));
    //     });
    // })
    // .catch(error => {
    //     console.error(error.message);
    // });
}