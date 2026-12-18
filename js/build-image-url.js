export default function buildImageUrl(filePath, imageSize = 500) {
    const imageBaseUrl = 'https://image.tmdb.org/t/p';
    const imageSizeUrl = `/w${imageSize}`;

    if(!filePath) {
        const placeholderUrl = new URL(
            '../images/empty-image-placeholder.jpg',
            import.meta.url
        ).href;
        return placeholderUrl;
    }

    return imageBaseUrl + imageSizeUrl + filePath;
}