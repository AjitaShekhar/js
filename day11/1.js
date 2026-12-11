//=========================================================================
//call back
//=========================================================================


//=========================================================================
//synchronous
//=========================================================================
// JavaScript executes one task and waits for it to finish before moving to the next task.

//=========================================================================
//synchronous
//=========================================================================
// JavaScript can start a task and continue doing other work while waiting for that task to finish.

console.log("Wake up");

setTimeout(function() {
    console.log("Brush teeth");
}, 2000);

console.log("Eat breakfast");

// Wake up
// Eat breakfast
// Brush teeth

//=========================================================================
// Callback Hell
//=========================================================================
setTimeout(function () {
    console.log("Wake up");

    setTimeout(function () {
        console.log("Brushed teeth");

        setTimeout(function () {
            console.log("Had breakfast");
        }, 1000);

    }, 1000);

}, 1000);

//hm cahte hai ek ke bad ek code run ho toh 
//ese krne se hm apne code ko one by one ek ke bad ek execute kra skte hai sb ek sath nhi hoga lekin ye trika itna feasable
//nhi hai kyunkyu ese jade task hone pr nesting ho jaegi or complicated ho jaega oy yehi jade nesting hone se call back hell
//create hota hai


//=========================================================================
//call back
//=========================================================================

function greet(callback) {
    console.log("Hello!");

    callback();
}

function sayBye() {
    console.log("Goodbye!");
}

greet(sayBye);

// Hello!
// Goodbye!


//=========================================================================
//inversion of control
//=========================================================================

// Imagine placeOrder was written by a food-delivery app. You cannot edit it. You can only write the callback.
// Written by the food app - you can't change this

function placeOrder(item, callback) {

    console.log("Order placed: " + item);

    callback();

    callback();
}


// Written by you

placeOrder("Pizza", function () {

    console.log("Payment of ₹500 done");

});

// Step 1: Calling placeOrder

placeOrder("Pizza", function () {
    console.log("Payment of ₹500 done");
});

// Step 2: Inside placeOrder

console.log("Order placed: " + item);

// Order placed: Pizza

// callback();
// Payment of ₹500 done

// Step 4: Second callback execution
// Look carefully at the original function.

// It contains:
// callback();

// callback();


// The callback is called two times!

// Therefore, the output becomes:
// Actual console output
// Order placed: Pizza

// Payment of ₹500 done
// Payment of ₹500 done

// Why is this called Inversion of Control?
// Normally, you might expect to control when your payment function executes.

// But here:
// - You write the callback.
// - You give that callback to placeOrder.
// - The food app's function decides when to execute it.
// - It also decides how many times to execute it.
// You have handed over control of your function to someone else's code.

// . Can we stop the payment from happening twice without editing placeOrder?
// This is the last question visible on your worksheet.

// Yes! We can use a small trick called a guard.

// Try this code:

function placeOrder(item, callback) {

    console.log("Order placed: " + item);

    callback();
    callback();
}

let paymentDone = false;

placeOrder("Pizza", function () {

    if (paymentDone === false) {

        console.log("Payment of ₹500 done");

        paymentDone = true;

    }

});

// Order placed: Pizza
// Payment of ₹500 done