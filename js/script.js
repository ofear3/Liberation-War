// Simple category filter for Documents and Photographs
function filterItems(cardClass, category) {
  var cards = document.querySelectorAll('.' + cardClass);

  cards.forEach(function (card) {
    var itemCategory = card.getAttribute('data-category');

    switch (category) {
      case 'all':
        card.classList.remove('hidden');
        break;
      case itemCategory:
        card.classList.remove('hidden');
        break;
      default:
        card.classList.add('hidden');
        break;
    }
  });
}

// Open photo preview modal with selected image
var isZoomed = false;

function openPhotoModal(imageUrl, caption) {
  var modal = document.getElementById('photo_modal');
  var img = document.getElementById('modal_photo_img');
  var title = document.getElementById('modal_photo_title');
  var downloadBtn = document.getElementById('modal_download_btn');

  img.src = imageUrl;
  img.style.transform = 'scale(1)';
  isZoomed = false;
  title.textContent = caption;
  downloadBtn.href = imageUrl;

  modal.showModal();
}

// Toggle zoom inside the photo modal
function toggleZoom() {
  var img = document.getElementById('modal_photo_img');

  switch (isZoomed) {
    case false:
      img.style.transform = 'scale(1.6)';
      img.style.transformOrigin = 'top left';
      isZoomed = true;
      break;
    case true:
      img.style.transform = 'scale(1)';
      isZoomed = false;
      break;
  }
}

// Simple contact form submit handler
function handleContactSubmit(event) {
  event.preventDefault();
  var successBox = document.getElementById('formSuccess');
  successBox.classList.remove('hidden');
  event.target.reset();
}
