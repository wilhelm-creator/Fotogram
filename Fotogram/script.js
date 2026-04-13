let images = [
  "./assets/img/Component-6.png",
  "./assets/img/Component-7.png",
  "./assets/img/Component-8.png",
  "./assets/img/Component-9.png",
  "./assets/img/Component-10.png",
  "./assets/img/Component-11.png",
  "./assets/img/Component-12.png",
  "./assets/img/Component-13.png",
  "./assets/img/Component-14.png",
  "./assets/img/Component-15.png",
  "./assets/img/Component-16.png"
];
let currentIndex = 0;
function init() {
  let gallery = document.getElementById("gallery");

  for (let i = 0; i < images.length; i++) {
    gallery.innerHTML += `<img onclick="openImage(${i}, event)" src="${images[i]}"alt="Foto ${i + 1}">`;
  }
}
function nextImage() {
  currentIndex++;

  if (currentIndex >= images.length) {
    currentIndex = 0;
  }

  openImage(currentIndex);
}
function prevImage() {
  currentIndex--;

  if (currentIndex < 0) {
    currentIndex = images.length - 1;
  }

  openImage(currentIndex);
}

const dialog = document.getElementById("dialog");

dialog.addEventListener("click", function(event) {
  if (event.target === dialog) {
    closeDialog();
  }
});


function openImage(index, event) {
  if (event) {
    event.stopPropagation()
  }

  currentIndex = index
  let fileName = images[index];


  dialog.innerHTML = `
<header class="dialog-header">
            <h2  id="dialog-title"></h2>
            <button class="button-dialog" onclick="closeDialog()"aria-label="Dialog schließen"><img src="./assets/icons/Close-icon.svg" alt="Close-Button"></button>
        </header>
        <section class="image-dialog">
            <img id="dialog-image" src="" alt="Bilder">
        </section>
        <footer class="dialog-footer">
         <button class="button-dialog" onclick="prevImage()"aria-label="Vorheriges Bild anzeigen"><img src="./assets/icons/Button-links.svg" alt="Button-links"></button>
         <div class="dialog-counter" id="counter"></div>
          <button class="button-dialog" onclick="nextImage()"aria-label="Nächstes Bild anzeigen"><img src="./assets/icons/Button-rechts.svg" alt="Button-rechts"></button>
        </footer>`


  let dialogTitle = document.getElementById("dialog-title");
  let dialogImage = document.getElementById("dialog-image");
  let counter = document.getElementById("counter");

  dialogTitle.textContent = `Bild ${index + 1}`;
  dialogImage.src = images[index];
  counter.textContent = `${index + 1} / ${images.length}`;

  dialog.showModal();
}
function closeDialog() {
  dialog.close();
}
