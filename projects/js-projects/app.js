

const changColor = document.querySelector('#box');
const anyEventFire = document.querySelector('body');
const backLinkWrapper = document.querySelector('.stiki');

let randomColor = () => {
    let rgb = [];

    let red = Math.floor(Math.random()*255);
    let green = Math.floor(Math.random()*255);
    let blue = Math.floor(Math.random()*255);

    rgb.push(red, green, blue);

    if (changColor) {
        changColor.style.backgroundColor = `rgb(${rgb})`;
    }
};

if (backLinkWrapper) {
    backLinkWrapper.addEventListener('click', (event) => {
        event.stopPropagation();
    });
}

if (anyEventFire) {
    anyEventFire.addEventListener('keyup', () => {
        randomColor();
    });

    anyEventFire.addEventListener('click', () => {
        randomColor();
    });
}
