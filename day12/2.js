// Why fetch() doesn't automatically throw an error when it receives a 404 response.

// How to handle errors using if, return, try and catch

// Why is 404 not an error for fetch?

// First, imagine you're visiting a shopping website.

// You request:
// https://dummyjson.com/products


// The server finds the products and sends them back.

// But now imagine you accidentally type:
// https://dummyjson.com/productz


// Notice the spelling mistake?

// We wrote productz instead of products.

// The server responds:
// HTTP Response
// 404 Not Found

// 404
// The server is saying:

// "I received your request, but I couldn't find the requested resource."

// Now here's the interesting part.

// Does fetch consider this a failed Promise?

// No!

// The server successfully received your request and sent back a response. Therefore, fetch() considers the HTTP response a fulfilled Promise, even though its status is 404.

// This is an important distinction.
// 1. Difference between HTTP error and network error
// Situation	What happens to fetch Promise?
// Correct URL, status 200	Fulfilled
// Wrong endpoint, status 404	Fulfilled
// Server error, status 500	Fulfilled
// No internet connection	Rejected
// Invalid domain name	Usually rejected

// Remember:
// - 404: Server responded, but resource wasn't found.
// - Network error: Browser couldn't successfully complete the request.
// That's why your worksheet says:
// A 404 is not an error for fetch.

// What are response.status and response.ok?
// Remember this code from the previous page?
// const response = await fetch(URL);

// console.log(response);


// The Response object contains two properties that are particularly important.
// A. response.status
// This tells us the HTTP status code.

// Examples:
// Status	Meaning
// 200	OK
// 201	Created
// 400	Bad Request
// 401	Unauthorized
// 403	Forbidden
// 404	Not Found
// 500	Internal Server Error

// B. response.ok
// This tells us whether the HTTP response has a successful status code.
// - true = Status is between 200 and 299.
// - false = Status is outside that range.
// Example 1 — Correct URL
// response.status  // 200
// response.ok      // true


// Successful HTTP response

// Example 2 — Wrong URL
// response.status  // 404
// response.ok      // false

// Let's perform the worksheet practical
// Your worksheet tells you to change the URL to:
// https://dummyjson.com/productz


// And add this line after the fetch line:
// console.log(response.status, response.ok);


// Let's write the complete code.

// const URL = "https://dummyjson.com/productz";

// async function getData() {

//     const response = await fetch(URL);

//     console.log(response.status, response.ok);

// }

// getData();



// Run this using Live Server and open your browser console.

// Expected output:
// 404 false


// Why?
// - 404 means the requested endpoint wasn't found.
// - false means the HTTP response wasn't successful.

// ===========================================================================
// Now fix the problem using if and return
// ===========================================================================
// const URL = "https://dummyjson.com/productz";

// async function getData() {

//     const response = await fetch(URL);

//     console.log(response.status, response.ok);

//     if (!response.ok) {

//         console.log("Something went wrong: " + response.status);

//         return;

//     }

//     const data = await response.json();

//     console.log(data);

// }

// getData();

// output:
// 404 false
// Something went wrong: 404

//========================================================================
// doing same as above using try catch(koi bhi error ko detect)
//========================================================================

// try means:
// "Try executing this code. If something goes wrong, handle the error."

// Example:
// try {

//     console.log("Hello");

// }


// The code inside the try block runs normally unless an exception occurs.
// 2. What is catch?
// catch handles an error thrown inside the associated try block.

// Example:
// try {

//     console.log("Before error");

//     throw new Error("Something went wrong");

//     console.log("After error");

// }
// catch(error) {

//     console.log("Error:", error.message);

// }


// Output:
// Before error
// Error: Something went wrong

// const URL = "https://dummyjson.com/products";

// async function getData() {

//     try {

//         const response = await fetch(URL);

//         if (!response.ok) {

//             console.log("Something went wrong: " + response.status);

//             return;

//         }

//         const data = await response.json();

//         console.log(data);

//     }

//     catch(error) {

//         console.log("Network error:", error.message);

//     }

// }

// getData();

// catch (error) {

//     console.log("Could not load products: " + error.message);

// }
// catch receives the error.
// error is a variable containing the error object.
// error.message gives us the description of the error

//==============================================================================
// Rendering Fetched Data
//==============================================================================

// Previously, you might have manually written the product data in JavaScript:
// const products = [

//     {
//         title: "Green Chili Pepper",
//         price: 0.99
//     },

//     {
//         title: "Apple",
//         price: 2.99
//     },

//     {
//         title: "Orange",
//         price: 3.99
//     }

// ];


// Here, you manually created the array.

// Then you passed that array to:
// main(products);


// And the main() function created cards for each product.

// But there was one problem:

// You had to manually write the product information.

// What if you wanted to display 100 products?

// Would you manually write all 100 products?

// Of course not!

// That's where APIs come in.
// 2. Now the API will provide the products
// Instead of manually writing the products, we will get them from the server.

// For example:
// const URL = "https://dummyjson.com/products?select=title,price,rating,thumbnail";


// This API returns product information.

// When we call:
// const response = await fetch(URL);

// const data = await response.json();


// We receive an object that looks approximately like this:
// {
//     products: [
//         {
//             title: "Green Chili Pepper",
//             price: 0.99,
//             rating: 4.5,
//             thumbnail: "image-url"
//         },

//         {
//             title: "Apple",
//             price: 2.99,
//             rating: 4.2,
//             thumbnail: "image-url"
//         }
//     ],

//     total: 194,
//     skip: 0,
//     limit: 30
// }


// Notice something important.

// The data variable contains the entire object.

// Inside that object, we have:
// - products — an array containing products.
// - total — total number of matching products.
// - skip — how many products were skipped.
// - limit — how many products were requested.
// This brings us to the most important line on your worksheet.
// 3. Why do we write main(data.products)?
// Your worksheet says:
// main(data.products);


// Let's understand why.

// First:
// data


// This is the complete object.

// Second:
// data.products


// This accesses only the products array inside the object.

// Third:
// main(data.products);


// This passes that array to the main() function.

// Let's understand it with code
// Let's create a simplified example.

// First, our main() function:
function main(arr) {

    for (let i = 0; i < arr.length; i++) {

        console.log(arr[i].title);

    }

}

// What does this function do?
// - Receives an array called arr.
// - Loops through the array.
// - Prints the title of each product.
// Now let's create getData():

async function getData() {

    const URL = "https://dummyjson.com/products";

    const response = await fetch(URL);

    const data = await response.json();

    console.log(data);

    main(data.products);

}

getData();