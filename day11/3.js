//===========================================================================
// Promises with async / await
//===========================================================================

// 1. First code example — Understanding async / await practically
// Your worksheet gives us this code:

async function showBattery() {

    const battery = await navigator.getBattery();

    console.log(battery);

    console.log("Level: " + battery.level);

    console.log("Charging: " + battery.charging);

}

showBattery();

// Line 1: Creating an async function

// async function showBattery() {


// We are creating a function called showBattery().
// We added the keyword async before it.
// Because we want to use await inside this function.

// Remember:
// - async marks a function as asynchronous.
// - An async function always returns a Promise.


// Line 2: The most important line
// const battery = await navigator.getBattery();

// Let's break this into two parts.

// Part A:
// navigator.getBattery()
// This asks the browser to provide your laptop's battery information.
// It returns a Promise.

// Part B:
// await navigator.getBattery()
// Now we use await.

// It tells JavaScript:
// "Wait until the Promise settles. If it succeeds, give me the actual battery information before continuing this function."
// So the variable battery gets the actual battery information, not the Promise object.

// Line 3: Print battery details
// console.log(battery);


// This prints the battery information object.
// Line 4: Print battery percentage
// console.log("Level: " + battery.level);


// Suppose your battery is at 85%.

// The value of battery.level will be:
// 0.85


// Remember, the battery level is represented as a decimal between 0 and 1.
// Line 5: Check charging status
// console.log("Charging: " + battery.charging);


// This gives either:
// - true — laptop is charging.
// - false — laptop is not charging.
// Expected output
// For example, if your laptop battery is at 85% and charging:
// BatteryManager {...}
// Level: 0.85
// Charging: true

//===========================================================================================

// Understand Web APIs
// Now imagine you're cooking food, and you need someone else to deliver the ingredients.

// Instead of stopping all your other work, you give the delivery task to someone else.

// You continue working while that person handles the delivery.

// This is similar to how Web APIs work in the browser.

// Web APIs are browser-provided features that handle certain operations outside the JavaScript Call Stack.

// For example:
// - setTimeout() — schedules a timer.
// - navigator.getBattery() — requests battery information.
// - DOM events — handle things like clicks.
// Let's take a practical example:
// console.log("Start");

// setTimeout(function() {
//     console.log("Timer finished");
// }, 2000);

// console.log("End");


// What happens?
// 1. JavaScript prints Start.
// 2. JavaScript encounters setTimeout().
// 3. The browser handles the timer.
// 4. JavaScript doesn't wait for two seconds. It continues.
// 5. JavaScript prints End.
// 6. When the timer finishes, its callback becomes eligible to enter the task queue.
// 7. When the Call Stack is empty, the callback can execute.
// Output:
// Start
// End
// Timer finished


// Important: Web APIs handle the waiting work. JavaScript can continue executing other code in the meantime.

//===========================================================================================
//Macrotask Queue-settimeout,setinterval,onclick
//===========================================================================================

// Understand the Macrotask Queue
// Your worksheet says:
// The callback queue from Class 26: setTimeout, setInterval and events like onclick.

// Let's understand this.

// Suppose you set a timer:
// setTimeout(function() {
//     console.log("Hello");
// }, 1000);


// The browser handles the timer.

// When the timer finishes, JavaScript cannot necessarily execute its callback immediately.

// Why?

// Because the Call Stack might still be busy executing other code.

// So the callback waits in the Macrotask Queue (also called the task queue).

// Think of it as a waiting line.


//===========================================================================================
//Microtask Queue-promise work: when a promise settles, the code waiting on it (the rest of an 
//async function after await) waits here.
//===========================================================================================

// Now we reach the most important new concept of this page
// Now we reach the most important new concept of this page.

// Your worksheet says:
// Microtask queue — promise work: when a promise settles, the code waiting on it (the rest of an async function after await) waits here.

// Let's understand this using an example.

// Imagine you write:

console.log("1");

Promise.resolve().then(function() {
    console.log("2");
});

console.log("3");

// Step 1:
// console.log("1");


Prints:
1


// Step 2:
// Promise.resolve().then(function() {
//     console.log("2");
// });


// The Promise is already fulfilled.

// But the callback inside .then() doesn't execute immediately.

// It is scheduled in the Microtask Queue.

// Step 3:
// console.log("3");


// This is synchronous code, so it executes immediately.

// Now the Call Stack becomes empty.

// JavaScript checks the Microtask Queue and executes its pending work.

// So 2 is printed.

// 1
// 3
// 2
// Remember: Promise callbacks and the continuation of an async function after await are scheduled as microtasks.


// Now let's understand the Event Loop's job.

// The Event Loop continuously checks whether the Call Stack is empty.

// When it is empty:
// 1. It processes all the pending microtasks.
// 2. Then it allows one macrotask to execute.
// 3. After that task finishes, it checks for microtasks again.
// 4. This process repeats.
// This is what your worksheet means when it says:

// Microtasks have higher priority than macrotasks.

// More precisely, the browser drains the microtask queue before moving on to the next task.

// Synchronous code → Microtasks → One Macrotask → Microtasks again

//===========================================================================================
// Promise,.then(),.catch()
//===========================================================================================

// const pizzaOrder = new Promise(function(resolve, reject) {

//     let pizzaReady = true;

//     if (pizzaReady) {
//         resolve("Pizza is ready!");
//     } else {
//         reject("Pizza could not be prepared!");
//     }

// });

//Important: resolve() and reject() don't print anything.
//They settle the Promise with a success value or rejection reason.
//.then() and .catch() prints the result that uh set in ur promise

const pizzaOrder = new Promise(function(resolve, reject) {

    let pizzaReady = true;

    if (pizzaReady) {
        resolve("Pizza delivered!");
    }
    else {
        reject("Pizza delivery failed!");
    }

});

pizzaOrder
    .then(function(result) {
        console.log(result);
    })
    .catch(function(error) {
        console.log(error);
    });

//===========================================================================================
// Promise.resolve()
//===========================================================================================

Promise.resolve("Hello");
// This is different from writing:

resolve("Hello");
// This is the function provided as an argument to the Promise constructor.
// You use it inside the Promise executor function.

Promise.resolve()
// This is a built-in JavaScript method that creates an already-fulfilled Promise 
// with the supplied value (or adopts the state of a supplied Promise/thenable)

const result = Promise.resolve("Hello");

result.then(function(value) {
    console.log(value);
});


Output:
Hello

//===========================================================================================
// Promise.reject()
//===========================================================================================
//similar as promise.resolve()


//===========================================================================================

// How are these connected to async/await?
// Now everything starts connecting.

// Look at these two examples.

// Method 1: Promise with then/catch

Promise.resolve("Pizza delivered!")

    .then(function(result) {
        console.log(result);
    })

    .catch(function(error) {
        console.log(error);
    });


// Method 2: async/await
async function orderPizza() {

    try {

        const result = await Promise.resolve("Pizza delivered!");

        console.log(result);

    } catch(error) {

        console.log(error);

    }

}

orderPizza();


// Both can handle the same Promise.
// The difference is how we write the code.