let array = []
let container = document.getElementById("array-container")

let sizeSlider = document.getElementById("sizeSlider")
let speedSlider = document.getElementById("speedSlider")

function generateArray(){

container.innerHTML=""
array=[]

let size = sizeSlider.value

for(let i=0;i<size;i++){

let value = Math.floor(Math.random()*350)+20
array.push(value)

let bar=document.createElement("div")
bar.classList.add("bar")
bar.style.height=value+"px"

container.appendChild(bar)

}

}

function sleep(){
return new Promise(resolve => setTimeout(resolve, speedSlider.value))
}

async function startSort(){

let algo=document.getElementById("algorithm").value

if(algo==="bubble")
await bubbleSort()

if(algo==="merge")
await mergeSort()

}