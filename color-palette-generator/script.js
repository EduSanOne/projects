const generateButton = document.querySelector('#generate-button');
const paletteColors = document.querySelector('.palette-colors');

generateButton.addEventListener('click',generatePallete);


function generatePallete() {
    const colors = [];

    for(let i = 0; i < 5; i++){
        colors.push(randomColor());
    }

    changeColors();
}

function randomColor(){
    const hexType = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6;i++){
        color += hexType[Math.floor(Math.random() * 16)];
    }
    return color;
}

function changeColors(){
    const boxColors = document.querySelectorAll('.color-box');

    boxColors.forEach((box)=> {
        const boxColor = box.color;
        const boxHex = box.colorHex;

        box
    })
}