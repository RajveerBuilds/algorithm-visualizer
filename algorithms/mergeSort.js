async function mergeSort(){
await mergeSortHelper(0,array.length-1)
}

async function mergeSortHelper(l,r){

if(l>=r) return

let mid=Math.floor((l+r)/2)

await mergeSortHelper(l,mid)
await mergeSortHelper(mid+1,r)

await merge(l,mid,r)

}

async function merge(l,mid,r){

let bars=document.getElementsByClassName("bar")

let left=array.slice(l,mid+1)
let right=array.slice(mid+1,r+1)

let i=0,j=0,k=l

while(i<left.length && j<right.length){

bars[k].classList.add("active")

await sleep()

if(left[i]<=right[j]){
array[k]=left[i]
i++
}else{
array[k]=right[j]
j++
}

bars[k].style.height=array[k]+"px"
bars[k].classList.remove("active")

k++

}

while(i<left.length){
array[k]=left[i]
bars[k].style.height=array[k]+"px"
i++
k++
}

while(j<right.length){
array[k]=right[j]
bars[k].style.height=array[k]+"px"
j++
k++
}

}