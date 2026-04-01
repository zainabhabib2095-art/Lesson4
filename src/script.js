//selected the image that was hidden by css
let picture = document.querySelector("#image");
let button = document.querySelector(".button");
let close = document.querySelector("#image button");



//created a function that makes the image display
function displayImage(){
    //style the image that was hidden by CSS to appear
    picture.style.display = "block";
button.innerHTML = "Here is a beautiful tree❤️"
}
button.addEventListener("click", displayImage)
function closeImage(){
    picture.style.display = "none";
    button.innerHTML = "View"
}
close.addEventListener("click", closeImage);

