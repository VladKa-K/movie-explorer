export default function searchClearButton() {
    document.querySelectorAll('.js--search').forEach((wrap) => {
        const input = wrap.querySelector('.js--search-input');
        const clearBtn = wrap.querySelector('.js--search-clear');
    
        clearBtn.addEventListener('click', () => {
            input.value = '';
            
            input.dispatchEvent(new Event('input', { bubbles: true }));
            
            input.focus();
        });
    });
}