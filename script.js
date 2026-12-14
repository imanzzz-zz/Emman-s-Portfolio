function toggleMenu() {
    let navbar = document.querySelector('.navbar');
    let isOpen = navbar.classList.toggle('open');
    document.getElementById('menu-toggle').setAttribute('aria-expanded', isOpen);
}

document.querySelectorAll('.navbar a').forEach(function(link) {
    link.addEventListener('click', function() {
        document.querySelector('.navbar').classList.remove('open');
        document.getElementById('menu-toggle').setAttribute('aria-expanded', false);
    });
});

function telegram() {
    window.open("https://t.me/itzemmanuelaquino", "_blank");
}

function instagram() {
    window.open("https://www.instagram.com/imanzzz.zz/", "_blank");
}

let videos = document.querySelectorAll(".project-card video");

videos.forEach(function(video) {
    let container = video.closest(".project-card");

    container.addEventListener("mouseenter", function() {
        video.play().catch(function() {});
    });

    container.addEventListener("mouseleave", function() {
        video.pause();
        video.load(); 
    });
});
