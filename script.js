const frame = document.querySelector(".frame");

const imagCont = document.querySelectorAll('.image');

const navigation = document.querySelectorAll(".nav");

imagCont.forEach(img => {
    frame.appendChild(img);
    img.hidden = true;
});


imagCont[0].hidden = false;
nav(imagCont, navigation);



function previous(array) {
    for (let i = 0; i < array.length; i++) {;
        if (array[i].hidden === false) {
            if (i !== 0) {
                array[i].hidden = true;
                array[i-1].hidden = false;
                break;
            }
            else {
                break;
            }
        }
    }
}

function next(array) {
    for (let i = 0; i < array.length; i++) {
        if (array[i].hidden === false) {
            if (i !== array.length - 1) {
                array[i].hidden = true;
                array[i + 1].hidden = false;
                break;
            }
            else {
                break;
            }
        }
    }
}

function nav(images, navigation) {
    navigation.forEach(nav => {
        nav.style.backgroundColor = 'transparent';
    })
    for (let i = 0; i <= (images.length-1); i++) {
        if(images[i].hidden === false) {
            navigation[i].style.backgroundColor = 'black';
        }
    }

}

function resetSlide(images)  {
    for (let i = 0; i < images.length; i++) {
        images[i].hidden = true;
    } 
}

const leftArrow = document.querySelector(".left");
const rightArrow = document. querySelector(".right");

leftArrow.addEventListener("click", () => {
    previous(imagCont);
    nav(imagCont, navigation);
})

rightArrow.addEventListener("click", () => {
    next(imagCont);
    nav(imagCont, navigation);
})

let j = 1;
const limit = Infinity;
const delay = 5000;
let index = 0;


function slideshow() {
    if (j < limit) {
        setTimeout(() => {
            if (index > imagCont.length -1) {
                index = 0;
            }
            resetSlide(imagCont);
            imagCont[index].hidden = false;
            nav(imagCont, navigation);
            index++;
            slideshow();
        }, delay);
    }
}
slideshow();

