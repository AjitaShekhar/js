// What is an API?
// Now let's understand the word API.

// API stands for Application Programming Interface.

// Think of an API as a communication channel between two applications.

// For example:

// Your frontend wants product information.

// Instead of directly accessing the backend database, it sends a request to an API.

// The API provides a way to request that information.

// For example:
// https://dummyjson.com/products

// This is an API endpoint.

// An endpoint is a particular URL through which you can access a particular resource or operation.

// In this case, the endpoint provides product information.

// What is GET Request?
// Your worksheet says:
// Your browser sends a GET request to a URL.

// GET is an HTTP method.

// It tells the server:

// "I want to retrieve some information."

// Other HTTP methods include:
// Method	Purpose
// GET	Retrieve information
// POST	Send/create information
// PUT	Update information
// PATCH	Partially update information
// DELETE	Delete information

// For now, just remember:

// GET = Ask the server to give you data.

// For example, when you open a shopping website and want to see its products, the frontend can send a GET request.

// Now understand the URL from your worksheet
// Your worksheet provides this URL:
// API URL
// https://dummyjson.com/products?select=title,price&limit=10&skip=25



// Don't get confused by this long URL.

// Let's divide it into parts.
// Part A: API endpoint
// https://dummyjson.com/products


// This means we are accessing the products API.
// Part B: Question mark (?)
// ?


// The question mark tells us that additional query parameters are starting.

// Query parameters allow us to customize the information we request.
// Part C: select=title,price
// select=title,price


// This means:

// "Give me only the title and price of the products."

// Instead of receiving every property, we request only these two.
// Part D: limit=10
// limit=10


// This means:

// "Give me a maximum of 10 products."
// Part E: skip=25
// skip=25


// This means:

// "Skip the first 25 products and give me the next products."

// This is useful for pagination.

// For example, imagine you have 100 products.
// - First page: skip 0, limit 10.
// - Second page: skip 10, limit 10.
// - Third page: skip 20, limit 10.
// Your worksheet uses skip=25 and limit=10.
// Let's decode the complete URL
// URL part	Meaning
// /products	Get products
// select=title,price	Only title and price
// limit=10	Maximum 10 products
// skip=25	Skip first 25 products


// In simple English:

// "Server, give me 10 products starting after the first 25 products. For each product, I only need its title and price."

//===================================================================================
//fetch
//===================================================================================

// fetch(URL) is how JavaScript sends that request. It returns a Promise.

// Remember what we learned earlier?

// A Promise represents a result that will be available later.

// Now let's connect it with fetch.

// Suppose we write:
// fetch("https://dummyjson.com/products");


// What happens?
// 1. JavaScript sends a request to the API.
// 2. The server receives the request.
// 3. The server processes it.
// 4. The server sends back a response.
// 5. fetch() returns a Promise representing the asynchronous request.
// Why a Promise?

// Because the server might take some time to respond.

// JavaScript doesn't need to freeze your entire webpage while waiting.

// That's why fetch returns a Promise.

// This is exactly where our previous Promise knowledge becomes useful!

// 8. Now understand the practical code from your worksheet
// Try This · Step 1 — Send the Request
// Your worksheet gives you this code:

// const URL = "https://dummyjson.com/products?select=title,price&limit=10&skip=25";

// async function getData() {

//     const response = await fetch(URL);

//     console.log(response);

// }

// getData();

// ======================================================================================
//JSON is not exactly js object
//======================================================================================

// First understand what happened in Step 1
// We previously wrote:
// const response = await fetch(URL);


// Remember the process?
// 1. fetch(URL) sends a request to the server.
// 2. fetch() returns a Promise.
// 3. await waits for that Promise to fulfil.
// 4. We receive a Response object.
// But the Response object is not the actual JavaScript product data.

// Think of it like receiving a parcel.
// - The Response object is the parcel.
// - The actual product information is inside the parcel.
// - We need to open the parcel to access the information.
// That's exactly what Step 2 does.
// 2. What is response.json()?
// Your worksheet says:
// response.json() turns the JSON text into a JS object. It is also a Promise, so we await again.

// Let's understand with an example.

// Imagine the server sends this JSON:
// {
//   "title": "iPhone",
//   "price": 70000
// }


// This is JSON data.

// JavaScript needs to parse this JSON into a JavaScript object so that we can access its properties.

// We do that using:
// response.json()


// After parsing, we can access:
// data.title
// data.price


// And get:
// iPhone
// 70000

// Important: response.json() itself returns a Promise because reading and parsing the response body is asynchronous.

// That's why we need another await.

// Why do we need await twice?
// Look at these two lines:
// const response = await fetch(URL);

// const data = await response.json();

// ======================================================================================
//the whole completed code again
// ======================================================================================

const URL = "https://dummyjson.com/products?select=title,price&limit=10&skip=25";

async function getData() {

    const response = await fetch(URL);

    console.log(response);

    const data = await response.json();

    console.log(data);

}

getData();

//finally after getting object as js we can now access each item as we did in js