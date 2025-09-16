const draggables = document.querySelectorAll('.draggable');
const dropZone = document.getElementById('dropZone');
const statusText = document.getElementById('captcha-status');
const captchaModal = document.getElementById('captcha-modal');
const mainContent = document.getElementById('main-content');


if (sessionStorage.getItem('captchaPassed') === 'true') {

  captchaModal.style.display = 'none';
  mainContent.style.display = 'block';
}

draggables.forEach(item => {
  item.addEventListener('dragstart', (e) => {
    e.dataTransfer.setData('text/plain', item.id);
  });
});

dropZone.addEventListener('dragover', (e) => {
  e.preventDefault();
  dropZone.style.borderColor = 'green';
});

dropZone.addEventListener('dragleave', () => {
  dropZone.style.borderColor = '#666';
});

dropZone.addEventListener('drop', (e) => {
  e.preventDefault();
  dropZone.style.borderColor = '#666';

  const draggedId = e.dataTransfer.getData('text/plain');

  if (draggedId === 'star') {
    statusText.textContent = 'CAPTCHA passed ✅';
    statusText.style.color = 'green';


    sessionStorage.setItem('captchaPassed', 'true');

    
    setTimeout(() => {
      captchaModal.style.display = 'none';
      mainContent.style.display = 'block';
    }, 1000);
  } else {
    statusText.textContent = 'Incorrect item ❌ Try again';
    statusText.style.color = 'red';
  }
});
