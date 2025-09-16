const images = document.querySelectorAll('.gallery-img');
const overlay = document.getElementById('lightboxOverlay');
const lightboxImage = document.querySelector('.lightbox-img');


images.forEach(img => {
  img.addEventListener('click', () => {
    lightboxImage.src = img.src;   
    overlay.style.display = 'flex'; 
  });
});

overlay.addEventListener('click', () => {
  overlay.style.display = 'none';
  lightboxImage.src = '';          
});

