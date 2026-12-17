// import { API_KEY } from "./config.local.js";
import { API_TOKEN } from "./config.local.js";

export default function getMovies() {
    // const url = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}`;
    const url = 'https://api.themoviedb.org/3/discover/movie';

    return fetch(url, {
        method: 'GET',
        headers: {
            Authorization: `Bearer ${API_TOKEN}`,
            Accept: 'application/json'
        }
    })
    .then(response => {
        if(!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        return response.json();
    });
}