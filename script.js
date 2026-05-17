const container = document.getElementById("array-container");

let array = [];

generateArray();

function generateArray() {

    container.innerHTML = "";

    array = [];

    let size = document.getElementById("size").value;

    for(let i = 0; i < size; i++) {

        let value = Math.floor(Math.random() * 400) + 20;

        array.push(value);

        let bar = document.createElement("div");

        bar.classList.add("bar");

        // BAR HEIGHT
        bar.style.height = `${value}px`;

        // BAR WIDTH
        bar.style.width = `${800 / size}px`;

        // SHOW NUMBER
        bar.innerText = value;

        container.appendChild(bar);
    }
}
function sleep(ms){
    return new Promise(resolve => setTimeout(resolve, ms));
}

function getSpeed(){
    return 101 - document.getElementById("speed").value;
}

async function bubbleSort(){

    document.getElementById("algo-name").innerText =
    "Algorithm: Bubble Sort";

    let bars = document.querySelectorAll(".bar");

    let start = performance.now();

    for(let i=0;i<array.length;i++){

        for(let j=0;j<array.length-i-1;j++){

            bars[j].style.background = "red";
            bars[j+1].style.background = "red";

            await sleep(getSpeed());

            if(array[j] > array[j+1]){

                let temp = array[j];
                array[j] = array[j+1];
                array[j+1] = temp;

                bars[j].style.height = `${array[j]}px`;
                bars[j+1].style.height = `${array[j+1]}px`;
            }

            bars[j].style.background = "#3b82f6";
            bars[j+1].style.background = "#3b82f6";
        }

        bars[array.length-i-1].style.background = "green";
    }

    let end = performance.now();

    document.getElementById("time").innerText =
    `Time: ${(end-start).toFixed(2)} ms`;
}

async function selectionSort(){

    document.getElementById("algo-name").innerText =
    "Algorithm: Selection Sort";

    let bars = document.querySelectorAll(".bar");

    let start = performance.now();

    for(let i=0;i<array.length;i++){

        let minIndex = i;

        bars[minIndex].style.background = "yellow";

        for(let j=i+1;j<array.length;j++){

            bars[j].style.background = "red";

            await sleep(getSpeed());

            if(array[j] < array[minIndex]){

                bars[minIndex].style.background = "#3b82f6";

                minIndex = j;

                bars[minIndex].style.background = "yellow";
            }

            else{
                bars[j].style.background = "#3b82f6";
            }
        }

        let temp = array[i];
        array[i] = array[minIndex];
        array[minIndex] = temp;

        bars[i].style.height = `${array[i]}px`;
        bars[minIndex].style.height = `${array[minIndex]}px`;

        bars[minIndex].style.background = "#3b82f6";
        bars[i].style.background = "green";
    }

    let end = performance.now();

    document.getElementById("time").innerText =
    `Time: ${(end-start).toFixed(2)} ms`;
}

async function insertionSort(){

    document.getElementById("algo-name").innerText =
    "Algorithm: Insertion Sort";

    let bars = document.querySelectorAll(".bar");

    let start = performance.now();

    for(let i=1;i<array.length;i++){

        let key = array[i];

        let j = i-1;

        while(j>=0 && array[j] > key){

            bars[j].style.background = "red";

            await sleep(getSpeed());

            array[j+1] = array[j];

            bars[j+1].style.height = `${array[j+1]}px`;

            bars[j].style.background = "#3b82f6";

            j--;
        }

        array[j+1] = key;

        bars[j+1].style.height = `${key}px`;
    }

    for(let i=0;i<bars.length;i++){

        bars[i].style.background = "green";
    }

    let end = performance.now();

    document.getElementById("time").innerText =
    `Time: ${(end-start).toFixed(2)} ms`;
}

async function mergeSort(arr,l,r,bars){

    if(l>=r) return;

    let mid = Math.floor((l+r)/2);

    await mergeSort(arr,l,mid,bars);

    await mergeSort(arr,mid+1,r,bars);

    let temp = [];

    let i=l;
    let j=mid+1;

    while(i<=mid && j<=r){

        bars[i].style.background = "red";
        bars[j].style.background = "red";

        await sleep(getSpeed());

        if(arr[i] < arr[j]){
            temp.push(arr[i++]);
        }
        else{
            temp.push(arr[j++]);
        }
    }

    while(i<=mid){
        temp.push(arr[i++]);
    }

    while(j<=r){
        temp.push(arr[j++]);
    }

    for(let k=l;k<=r;k++){

        arr[k] = temp[k-l];

        bars[k].style.height = `${arr[k]}px`;

        bars[k].style.background = "green";

        await sleep(getSpeed());
    }
}

async function mergeSortStart(){

    document.getElementById("algo-name").innerText =
    "Algorithm: Merge Sort";

    let bars = document.querySelectorAll(".bar");

    let start = performance.now();

    await mergeSort(array,0,array.length-1,bars);

    let end = performance.now();

    document.getElementById("time").innerText =
    `Time: ${(end-start).toFixed(2)} ms`;
}

async function partition(arr,low,high,bars){

    let pivot = arr[high];

    bars[high].style.background = "yellow";

    let i = low - 1;

    for(let j=low;j<high;j++){

        bars[j].style.background = "red";

        await sleep(getSpeed());

        if(arr[j] < pivot){

            i++;

            [arr[i],arr[j]] = [arr[j],arr[i]];

            bars[i].style.height = `${arr[i]}px`;
            bars[j].style.height = `${arr[j]}px`;
        }

        bars[j].style.background = "#3b82f6";
    }

    [arr[i+1],arr[high]] = [arr[high],arr[i+1]];

    bars[i+1].style.height = `${arr[i+1]}px`;
    bars[high].style.height = `${arr[high]}px`;

    bars[high].style.background = "#3b82f6";

    return i+1;
}

async function quickSort(arr,low,high,bars){

    if(low < high){

        let pi = await partition(arr,low,high,bars);

        await quickSort(arr,low,pi-1,bars);

        await quickSort(arr,pi+1,high,bars);
    }
}

async function quickSortStart(){

    document.getElementById("algo-name").innerText =
    "Algorithm: Quick Sort";

    let bars = document.querySelectorAll(".bar");

    let start = performance.now();

    await quickSort(array,0,array.length-1,bars);

    for(let i=0;i<bars.length;i++){
        bars[i].style.background = "green";
    }

    let end = performance.now();

    document.getElementById("time").innerText =
    `Time: ${(end-start).toFixed(2)} ms`;
}

document.getElementById("size").addEventListener("input",generateArray);