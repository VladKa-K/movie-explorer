import { API_KEY } from "./config.local.js";

export function getMovies() {
    const url = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}`;

    fetch(url)
    .then(response => {
        return response.json();
    })
    .then(resultObj => {
        showResult(resultObj);
        showMovies(resultObj.results);
        // return resultObj;
    });

    function showResult(objData) {
        console.log(objData);
    }

    function showMovies(moviesArr) {
        console.log(moviesArr);
    }
}