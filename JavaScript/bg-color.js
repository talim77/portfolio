console.log("My first DOM project");

const colorChanged = document.querySelector("h1");
const rgbDisplay = document.querySelector(".rgbV");
const btn = document.querySelector("#btn");

let counter = 0;

if (btn && colorChanged && rgbDisplay) {
    btn.addEventListener("click", function () {
        counter += 1;

        const r = Math.floor(Math.random() * 255);
        const g = Math.floor(Math.random() * 255);
        const b = Math.floor(Math.random() * 255);
        const rgb = [r, g, b];

        colorChanged.textContent = `Background color changed ${counter} times`;
        document.body.style.backgroundColor = `rgb(${rgb.join(", ")})`;
        rgbDisplay.textContent = `RGB : ${rgb.join(",")}`;

        if (r < 100 || g < 100 || b < 100) {
            colorChanged.style.color = "white";
            rgbDisplay.style.color = "white";
        } else {
            colorChanged.style.color = "black";
            rgbDisplay.style.color = "black";
        }
    });
}
