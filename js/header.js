export default function header() {
    const header = document.querySelector('.js--header');

    window.addEventListener('scroll', event => {
        if(window.scrollY > 0) {
            header.classList.add('is-sticky');
        } else {
            header.classList.remove('is-sticky');
        }
    });
}