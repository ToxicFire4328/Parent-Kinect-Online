const images = document.getElementById('carouselImages');
let currentIndex = 0;
const imageWidth = document.querySelector('.carousel img').offsetWidth; // Dynamically gets the width of an image

function nextImage() {
    if (currentIndex < images.children.length - 3) {
        currentIndex++;
        images.style.transform = `translateX(-${currentIndex * imageWidth}px)`;
    }
}

function prevImage() {
    if (currentIndex > 0) {
        currentIndex--;
        images.style.transform = `translateX(-${currentIndex * imageWidth}px)`;
    }
}

// Dynamically adjust imageWidth if window resizes
window.addEventListener('resize', () => {
    imageWidth = document.querySelector('.carousel img').offsetWidth;
});
