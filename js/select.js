export default function customSelect() {
    const selects = document.querySelectorAll('.js--select');

    selects.forEach(item => {
        new TomSelect(item,{
            create: false,
            controlInput: null
        });
    })
}