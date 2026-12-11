//======================================================
// Promises with async / await
//======================================================
// First, why do we need Promises?
// Let's connect this with what we already learned.

// Imagine you're ordering pizza.
// 1. You place an order.
// 2. The restaurant starts preparing it.
// 3. You wait for the restaurant to finish.
// 4. The restaurant tells you whether the order was successful or failed.
// But here's the problem:

// You don't know exactly when the pizza will be ready.

// It might take 10 minutes or 30 minutes.

// JavaScript faces the same situation when it performs tasks such as:
// - Getting data from a server.
// - Reading files.
// - Accessing device information.
// - Fetching information from an API.
// These tasks take time.

// So JavaScript uses something called a Promise.

// What exactly is a Promise?
// A Promise is an object that stands for a value that will be ready later.

// A Promise has three states.

// 1. Pending

// The operation is still happening.

// 2. Fulfilled

// The operation completed successfully, and you got the result.

// 3. Rejected

// The operation failed, and you got an error.



//==================================================================

// Understand this important sentence from your worksheet
// Your worksheet says:

// "Instead of taking your callback, the function gives you back a promise, so you keep control of what happens next."

// Let's understand what this means.

// Remember our previous topic, callbacks?

// We wrote:


// function placeOrder(callback) {

//     console.log("Order placed");

//     callback();

// }

// placeOrder(function() {

//     console.log("Payment done");

// });

// What happened here?
// - We gave our function to placeOrder().
// - placeOrder() received our function.
// - placeOrder() decided when to execute it.
// This was Inversion of Control.
// Now what happens with a Promise?
// Instead of giving another function a callback, we can receive a Promise from it.

// Look at this simple example:

// function placeOrder() {

//     return new Promise(function(resolve, reject) {

//         resolve("Pizza delivered!");

//     });

// }

// const result = placeOrder();

// console.log(result);


//==================================================================
//navigator
//==================================================================

// navigator is a built-in browser object.

// It provides information and features related to the browser and the device.
// For example, your browser can use it to access certain device information.

// What is getBattery()?
// navigator.getBattery()


// This asks the browser:
// "Please give me the battery information of this laptop."

// It can provide information such as:
// - Battery level.
// - Whether the laptop is charging.
// But remember something!

// Getting this information may take some time.

// Therefore, navigator.getBattery() returns a Promise.

// function showBattery() {

//     const battery = navigator.getBattery();

//     console.log(battery);

// }

// showBattery();     //this will work in chrome not safari

// const battery = navigator.getBattery();

// We are asking the browser to provide battery information.

// But the information isn't necessarily ready immediately.

// So navigator.getBattery() returns a Promise.

// That Promise gets stored inside the variable battery.

// console.log(battery);

// We are printing whatever is stored in battery.

// But what is stored there?

// A Promise object!

// Not the actual battery details.


