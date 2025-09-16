document.addEventListener("DOMContentLoaded", function () {
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxOverlay = document.getElementById("lightboxOverlay");

    lightboxImage.addEventListener("click", function () {
        lightboxOverlay.style.display = "flex";
    });

    lightboxOverlay.addEventListener("click", function (event) {
        if (event.target === lightboxOverlay) {
            lightboxOverlay.style.display = "none";
        }
    });
});