import buildImageUrl from './buildImageUrl.js';

export default function createCard(movie, cardsWrap) {
    const card = document.importNode(cardsWrap.content, true);
    const cardImage = card.querySelector('.js--movie-card-img');

    function formatRating(voteAverage, voteCount) {
        if (!voteCount || voteAverage == null) {
            return '—';
        }

        return voteAverage.toFixed(1);
    }

    cardImage.src = buildImageUrl(movie.poster_path);
    cardImage.alt = movie.title;
    card.querySelector('.js--movie-card-title').textContent = movie.title;
    card.querySelector('.js--movie-card-year').textContent = formatRating(movie.vote_average, movie.vote_count);
    card.querySelector('.js--movie-card-rating').textContent = movie.vote_average.toFixed(1);

    return card;
}