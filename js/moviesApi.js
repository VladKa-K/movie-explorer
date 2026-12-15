// import { API_KEY } from "./config.local.js";
import { API_TOKEN } from "./config.local.js";

export function getMovies() {
    // const url = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}`;
    const url = 'https://api.themoviedb.org/3/discover/movie';

    fetch(url, {
        method: 'GET',
        headers: {
            Authorization: `Bearer ${API_TOKEN}`,
            Accept: 'application/json'
        }
    })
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