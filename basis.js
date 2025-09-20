let leftArrow = document.querySelector(".left");
let rightArrow = document.querySelector(".right");
let allImages = document.querySelectorAll(".image");

let counter = 0;

rightArrow.addEventListener('click', function () {
    if (counter < 3)  {
        allImages[counter].style.opacity = '0';  
        allImages[++counter].style.opacity = '1';
        allImages.forEach(function (image) {
            image.style.transitionDelay = '0s';
        });  
    } else {
        allImages[counter].style.opacity = '0'; 
        allImages[0].style.opacity = '1'; 
        counter = 0;
        allImages.forEach(function (image) {
            image.style.transitionDelay = '0.3s';
        });
    }
});

leftArrow.addEventListener('click', function () {
    if (counter > 0) {
        allImages[counter].style.opacity = '0';
        allImages[--counter].style.opacity = '1';
        allImages.forEach(function (image) {
            image.style.transitionDelay = '0.3s';
        });
    } else {
        allImages[counter].style.opacity = '0';
        allImages[3].style.opacity = '1';
        counter = 3;
        allImages.forEach(function (image) {
            image.style.transitionDelay = '0s';
        });
    }

});