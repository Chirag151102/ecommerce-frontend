// 1. Select the elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

// 2. Add the Event Listener
hamburger.addEventListener('click', () => {
    // 3. Toggle the 'active' class on the nav menu
    navMenu.classList.toggle('active');
    
    // Optional: Change hamburger icon to an "X" when open
    const icon = hamburger.querySelector('i');
    if (navMenu.classList.contains('active')) {
        icon.classList.replace('fa-bars', 'fa-times');
    } else {
        icon.classList.replace('fa-times', 'fa-bars');
    }
});

// 4. Close menu when a link is clicked (Improve user experience)
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.querySelector('i').classList.replace('fa-times', 'fa-bars');
    });
});