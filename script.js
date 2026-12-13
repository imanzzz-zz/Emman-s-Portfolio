function toggleMenu() {
    let navbar = document.querySelector('.navbar');
    navbar.classList.toggle('hover');
}

function telegram() {
    window.open("https://web.telegram.org/k/#@itzemmanuelaquino", "_blank");
}

function instagram() {
    window.open("https://www.instagram.com/imanzzz.zz/", "_blank");
}

let videos = document.querySelectorAll(".project-card video");

videos.forEach(function(video) {
    let container = video.closest(".project-card");

    container.addEventListener("mouseenter", function() {
        video.play();
    });

    container.addEventListener("mouseleave", function() {
        video.pause();
        video.currentTime = 0;
    });
});