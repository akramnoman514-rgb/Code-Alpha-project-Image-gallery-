let currentIndex = 0;
const images = document.querySelectorAll(".gallery-item");

function openLightbox(src) {
    document.getElementById("lightbox").style.display = "flex";
    document.getElementById("lightbox-img").src = src;

    currentIndex = [...images].findIndex(
        image => image.src === src
    );
}

function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}

function changeImage(step) {
    currentIndex =
        (currentIndex + step + images.length) % images.length;

    document.getElementById("lightbox-img").src =
        images[currentIndex].src;
}

function filterImages(category) {
    images.forEach(image => {
        if (
            category === "all" ||
            image.classList.contains(category)
        ) {
            image.style.display = "block";
        } else {
            image.style.display = "none";
        }
    });
}