let randomBtn = document.querySelector(".randomBtn")
let applybtn = document.querySelector(".applyBtn")
let colorInput = document.querySelector("#colorInput")
let currentColorValue = document.querySelector(".currentColorValue")
let container = document.querySelector(".container")

console.log(randomBtn, applybtn,colorInput,currentColorValue )

const colorArray = ["red", "green", "blue", "yellow", "pink", "orange", "purple", "brown", "black", "white", "gray", "aqua"]

const changeColor = (color) => {
    container.style.backgroundColor = color;
    currentColorValue.innerText = color;
}
const handleRandomBtnClick = () => {
    const randomColor = colorArray[Math.floor(Math.random() * colorArray.length)];
    changeColor(randomColor);
}
const handleApplyBtnClick = () => {
    const color = colorInput.value;
    changeColor(color);
}

randomBtn.addEventListener("click", handleRandomBtnClick)
applybtn.addEventListener("click", handleApplyBtnClick)


changeColor("green")