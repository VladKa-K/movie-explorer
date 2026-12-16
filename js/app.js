import header from "./header.js";
import { getMovies } from "./moviesApi.js";
import { searchClearButton } from "./search.js";
import { customSelect } from "./select.js";

header();
searchClearButton();
customSelect();

getMovies().then(moviesObj => {
    console.log(moviesObj)
})
.catch(error => {
    console.error(error.message);
});