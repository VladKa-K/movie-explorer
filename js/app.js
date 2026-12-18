import header from "./header.js";
import searchClearButton from "./search.js";
import customSelect from "./select.js";
import createCatalog from "./movies-catalog.js";

header();
searchClearButton();
customSelect();
createCatalog();

// document.addEventListener('click', element => {
//     const cardButton = element.target.closest('.js--movie-card-button');

//     if(element.target.closest('.js--movie-card-button')) {
//         console.log(cardButton);
//     }
// });