//==================================================================
// Synchronous JavaScript
//==================================================================
// Each line waits for the previous line to finish.

// console.log("First");

// console.log("Second");

// console.log("Third");

// First
// Second
// Third

//==================================================================
// Asynchronous JavaScript
//==================================================================
// Asynchronous means JavaScript can start an operation, arrange for its callback to run later, and continue executing the 
// next lines without waiting for that operation to finish.

// console.log("First");

// setTimeout(function() {
//     console.log("Second");
// }, 2000);

// console.log("Third");

// First
// Third
// Second


function printB() {
    console.log("B");
}
console.log("A");
setTimeout(printB, 2000);
console.log("C");

//A
//C
//B

//==================================================================
function sayHi() {
    console.log("Hi!");
}
setTimeout(sayHi, 3000);
setTimeout(sayHi(), 3000);

// Line 1: setTimeout(sayHi, 3000);
// sayHi without brackets is a reference to the function. You're handing over the function itself.
// You're telling setTimeout: "Here is the function, run it after 3 seconds."
// Prints "Hi!" after 3 seconds.

// Line 2: setTimeout(sayHi(), 3000);
// sayHi() with brackets means call the function right now.
// So JavaScript runs sayHi() immediately, and it prints "Hi!" immediately.
// Then sayHi() returns undefined (the function has no return statement), so setTimeout receives 
// undefined instead of a function. It has nothing to run after 3 seconds.

//==================================================================
let count = 0;
setInterval(function () {
    count++;
    console.log("Tick " + count);
}, 1000);

// It keeps going forever until you refresh the page.

//==================================================================
//call stack
//==================================================================

// The Big Idea: JavaScript has only ONE call stack

// But then how does setTimeout wait 2 seconds without freezing everything? Because JavaScript doesn't
// do the waiting itself. It gets help from the browser.

// setTimeout is called on the call stack.
// It hands the timer over to Web APIs (the browser runs the timer).
// The call stack moves on and continues with other code.
// When the timer is done, the callback goes into the callback queue.
// The event loop watches the stack. Only when the stack is empty, it moves the callback onto the stack.
// The callback finally runs.

function printB() {
    console.log("B");
}
console.log("A");
setTimeout(printB, 0);
console.log("C");

// The output is A, C, B. Even with 0 ms, setTimeout hands the timer to the Web APIs, and when it finishes,
//printB goes into the callback queue instead of running immediately. The event loop moves it to the call stack only
// when the call stack is empty, so console.log("C") runs first, and B prints last.

