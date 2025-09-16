document.addEventListener('DOMContentLoaded', function () {
  const aboutPhoto = document.querySelector('.about-photo');
  const lightboxOverlay = document.createElement('div');
  lightboxOverlay.className = 'lightbox-overlay';

  const lightboxImg = document.createElement('img');
  lightboxImg.className = 'lightbox-img';

  lightboxOverlay.appendChild(lightboxImg);
  document.body.appendChild(lightboxOverlay);


  aboutPhoto.addEventListener('click', function () {
    lightboxImg.src = aboutPhoto.src;
    lightboxOverlay.style.display = 'flex';
  });


  lightboxOverlay.addEventListener('click', function () {
    lightboxOverlay.style.display = 'none';
    lightboxImg.src = '';
  });
});