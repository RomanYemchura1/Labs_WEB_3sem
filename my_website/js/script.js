document.addEventListener('DOMContentLoaded', function() {
    const burger = document.querySelector('.burger');
    const menu = document.querySelector('.actions');
    const body = document.body;
    const html = document.documentElement;
    const items = document.querySelectorAll('.actions a, .actions button');

    function closeMenu() {
        menu.classList.remove('active');
        burger.classList.remove('active');
        body.classList.remove('no-scroll');
        html.classList.remove('no-scroll');
    }
    
    burger.addEventListener('click', () => {
        menu.classList.toggle('active');
        burger.classList.toggle('active');
        body.classList.toggle('no-scroll');
        html.classList.toggle('no-scroll');
    });

    items.forEach(item => {
        item.addEventListener('click', () => {
            setTimeout(closeMenu, 100);
        });
    });
    
    menu.addEventListener('click', (e) => {
        if (e.target.classList.contains('actions')) {
            closeMenu();
        }
    });
});