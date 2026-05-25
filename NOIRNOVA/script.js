// LOADER

window.addEventListener('load', ()=>{
  document.querySelector('.loader').style.display = 'none';
});

// GALLERY

const gallery = document.getElementById('gallery-container');

const categories = [
  'cyberpunk',
  'anime',
  'futuristic',
  'luxury',
  'abstract'
];

let allImages = [];

categories.forEach(category => {

  for(let i = 1; i <= 50; i++){

    allImages.push({
      category: category,
      src: `images/${category}/${category}${i}.jpg`
    });

  }

});

function displayImages(images){

  gallery.innerHTML = '';

  images.forEach(image => {

    gallery.innerHTML += `
      <div class="card ${image.category}">
        <img src="${image.src}" alt="art">
      </div>
    `;

  });

  addLightbox();

}

displayImages(allImages);

// FILTER

function filterGallery(category){

  if(category === 'all'){
    displayImages(allImages);
  }
  else{

    const filtered = allImages.filter(img => img.category === category);

    displayImages(filtered);

  }

}

// LIGHTBOX

function addLightbox(){

  const images = document.querySelectorAll('.card img');

  const lightbox = document.getElementById('lightbox');

  const lightboxImg = document.getElementById('lightbox-img');

  images.forEach(image => {

    image.onclick = () => {

      lightbox.style.display = 'flex';

      lightboxImg.src = image.src;

    }

  });

  lightbox.onclick = () => {
    lightbox.style.display = 'none';
  }

}

// BACK TO TOP

const topBtn = document.getElementById('topBtn');

window.onscroll = () => {

  if(document.documentElement.scrollTop > 300){
    topBtn.style.display = 'block';
  }
  else{
    topBtn.style.display = 'none';
  }

}

topBtn.onclick = () => {
  window.scrollTo({
    top:0,
    behavior:'smooth'
  });
}