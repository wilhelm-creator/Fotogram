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
function init() {
  let gallery = document.getElementById("gallery");

  for (let i = 0; i < images.length; i++) {
    gallery.innerHTML += `<img onclick="openImage(${i})" src="${images[i]}">`;
  }
}
const dialog = document.getElementById("dialog")
function openImage(index) {
  let dialogImage = document.getElementById("dialog-image");

  dialogImage.src = images[index]
  dialog.showModal();
}
function closeDialog(){
dialog.close();
}