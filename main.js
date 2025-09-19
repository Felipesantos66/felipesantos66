document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menu-toggle');
    const nav = document.querySelector('nav');
    const header = document.querySelector('header');

  
    menuToggle.addEventListener('click', function() {
        nav.classList.toggle('open');
    });

   
    document.addEventListener('click', function(event) {
        if (!header.contains(event.target)) {
            nav.classList.remove('open');
        }
    });


    const navLinks = document.querySelectorAll('.nav-list a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                nav.classList.remove('open');
            }
        });
    });
});
