document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');

    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        menuToggle.classList.toggle('menu-open');
    });
});


/* JavaScript para ajustar dinamicamente a altura da barra de navegação */
window.addEventListener('load', function() {
    var profilePic = document.getElementById('profile-pic');
    var navbar = document.querySelector('.navbar.custom-navbar');
    navbar.style.height = profilePic.clientHeight + 'px';
});

window.addEventListener('resize', function() {
    var profilePic = document.getElementById('profile-pic');
    var navbar = document.querySelector('.navbar.custom-navbar');
    navbar.style.height = profilePic.clientHeight + 'px';
});