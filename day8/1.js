// JavaScript also allows us to store a complete function inside a variable!

// function sayHello() {
//     console.log("Hello!");
// }

// const greet = sayHello;

// console.log(greet);

// greet();

// const greet = sayHello;

// This is the most important line.

// Notice that we wrote sayHello, NOT sayHello().

// What does this mean?

// We are assigning the function itself to the variable greet.

console.log(greet);
// It displays the function itself in the console. It does not execute the function.
greet();
// Now we execute the function through the variable greet.

//=====================================================================
//Call back
//=====================================================================

function add(a, b) {
    return a + b;
}

function multiply(a, b) {
    return a * b;
}

function calculate(a, b, operation) {
    return operation(a, b);
}

console.log(calculate(4, 5, add));

console.log(calculate(4, 5, multiply));

//=====================================================================
// Anonymous Callback Functions
//=====================================================================

// An anonymous function is a function that doesn't have its own name.
// function (a, b) {
//     return a ** b;
// }

console.log(calculate(2, 10, function(a, b) {
    return a ** b;
}));



//=====================================================================================

// function helloworld(){
//     console.log("hello")
// }
// setTimeout(helloworld,5000)//5 sec ke bad function ko call krega to fit print hoga hello
//sirf isi ke liye kam nhi krta or bhi kam krta hai ye settimeout wala function


// function helloworld(){
//     console.log("hello 2")
// }
// console.log("hello 1")
// setTimeout(helloworld,5000)
// console.log("hello 3")//yha pr pehle hello 1 turant print fir hello 3 fir jb suru se abhi tk lekr 5sec ho jaenge toh hello 2 print


// console.log("hello 1")
// setTimeout(helloworld,500)
// console.log("hello 3")

// console.log("hello 1")
// setTimeout(helloworld,100)
// console.log("hello 3")

// console.log("hello 1")
// setTimeout(helloworld,0)//0 time dene ke liye bhi pehle jaise hi output last me hello 2 print hoga
// console.log("hello 3")

console.log("First");

setTimeout(function() {
    console.log("Second");
}, 2000);

console.log("Third");

let count = 0;
setInterval(function () {
    count++;
    console.log("Tick " + count);
}, 1000);