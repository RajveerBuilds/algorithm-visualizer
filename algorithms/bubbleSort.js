async function bubbleSort(){

let bars=document.getElementsByClassName("bar")

for(let i=0;i<array.length;i++){

for(let j=0;j<array.length-i-1;j++){

bars[j].classList.add("active")
bars[j+1].classList.add("active")

await sleep()

if(array[j] > array[j+1]){

let temp=array[j]
array[j]=array[j+1]
array[j+1]=temp

bars[j].style.height=array[j]+"px"
bars[j+1].style.height=array[j+1]+"px"

}

bars[j].classList.remove("active")
bars[j+1].classList.remove("active")

}

bars[array.length-i-1].classList.add("sorted")

}

}