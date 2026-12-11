// js pehle execution context create krta hai usme bhi pehle global exe context taki usme memory allocate ho sake 
//do phase me hota hai 
// 1.memory allocation
// 2.execution phase
// pehle code pdhega or var me undefined store kr dega or let const ke value ko unintialized rehne dega or function def
//bhi store kr lega isiliye funtion call pehle kr skte hai before declaration 

//fir second step execution ka ata hai isme code one by one read hota hai and jaise var wale pr aaega uske value store
//kr dega or let const wala jb read hoga toh tdz se bhr aa jaega or value store uska ho jaega or jaise koi function call read
//hoga toh wha se fuction execution context create hoga fir iska alg global wagera hota hai 

//works
// console.log(x)
// var x=2

//error
// console.log(y)
// let y=2

//error
// console.log(z)
// const z=1

//ese function call stack ke andr hote hai as uh know

// function first() {
//     console.log("First");
// }

// function second() {
//     first();
//     console.log("Second");
// }

// second();


// greet();

// function greet() {
//     console.log("Hello Ajita");
// }

// ese scope bhi hote hai js me teen trh ke hote hai
// function
// global 
// block 

// var ek function scope hai
// let const block scope hai

function greet() {

    let name = "Ajita";

    console.log(name);
}

greet();

console.log(name);//error

// block scope
{
    let a = 10;

    const b = 20;

    console.log(a);
    console.log(b);
}

{
    let a = 10;
}

console.log(a);//error


{
    var a = 10;
}

console.log(a);//not an error as var is not a block scope its a function scope

//IMPORTANT
//lexical approach

let name = "Ajita";

function greet() {
    console.log(name);
}

function anotherFunction() {

    let name = "Rahul";

    greet();
}

anotherFunction();


if (true) {//py me x if ke andr wala bhr tb hu access kr skte hsi jb if wala condition true ho
    let x = 10;

    if (true) {
        x = 20;  // Updating existing x
        console.log(x);
    }

    console.log(x);
}

if (true) {
    let x = 10;

    if (true) {
        let x = 20;  // New variable
        console.log(x);
    }

    console.log(x);
}

function maximum(arr){
    if(Array.isArray(arr)==false){
        console.log("this is not an array");
        return;
    }
    if(arr.length==0){
        console.log("this is not an array")
        return;
    }
    let index=0
    maxV=arr[0]
    while(index<arr.length){
        if(maxV<arr[index]){
            maxV=arr[index]
        }
        index++;
    }
    return maxV;
}
console.log(maximum([1,2,3,4,5]))
// console.log(max([ab,b]))
console.log(maximum([true,false]))

//ye code tb kam nhi krega jb array pass nhi krenge or empty array pas kr diye toh
