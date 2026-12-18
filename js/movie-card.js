import buildImageUrl from './build-image-url.js';

export default function createCard(movie, cardTemplate) {
    const card = document.importNode(cardTemplate.content, true);
    const cardImage = card.querySelector('.js--movie-card-img');

    function formatRating(voteAverage, voteCount) {
        if (!voteCount || voteAverage == null) {
            return '—';
        }

        return voteAverage.toFixed(1);
    }

    card.querySelector('.js--movie-card').dataset.id = movie.id;
    cardImage.src = buildImageUrl(movie.poster_path);
    cardImage.alt = movie.title;
    card.querySelector('.js--movie-card-button').textContent = movie.title;
    card.querySelector('.js--movie-card-year').textContent = movie.release_date ? movie.release_date.slice(0, 4) : '—';
    card.querySelector('.js--movie-card-rating').textContent = formatRating(movie.vote_average, movie.vote_count);

    return card;
}