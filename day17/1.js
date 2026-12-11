//=======================================================================
//already function giving promise
//=======================================================================

//=======================================================================
//try catch outside function
//=======================================================================

try {
    let a = 10;
    let b = 0;

    console.log(a / b);
}
catch(error) {
    console.log("Something went wrong");
}


//=======================================================================
//try catch inside function
//=======================================================================

async function getData() {
    try {
        const response = await fetch(URL);
        const data = await response.json();

        console.log(data);

    } catch (error) {
        console.log(error);
    }
}

getData();


//=======================================================================
//then catch outside function
//=======================================================================

fetch("https://dummyjson.com/products")
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        console.log(data);
    })
    .catch(function(error) {
        console.log(error);
    });


//=======================================================================
//try catch outside function
//=======================================================================



//=======================================================================
//creating new promise manually-important to use condition if else
//=======================================================================

//=======================================================================
//then catch outside function- we can normally create a function jisme hm ye sb andr dal skte hai
//=======================================================================

// let myPromise = new Promise(function(resolve, reject) {

//     let age = 20;

//     if(age >= 18) {
//         resolve("You are eligible");
//     }
//     else {
//         reject("You are not eligible");
//     }

// });


//=======================================================================
//try catch
//=======================================================================

let myPromise = new Promise(function(resolve, reject) {

    let age = 20;

    if(age >= 18) {
        resolve("You are eligible");
    }
    else {
        reject("You are not eligible");
    }

});

async function checkAge() {

    try {
        let result = await myPromise;
        console.log(result);
    }

    catch(error) {
        console.log(error);
    }

}

checkAge();


//try catch fetch error ko pkdta hai na ki 404 kyunki 404 toh fetch error hai hi nhi
//404 error ko pkdne ke liye respponse.status and response.ok se pta lgate haiconst products = ["Phone", "Laptop", "Headphones"];



const products = ["Phone", "Laptop", "Headphones"];
products.forEach(function(item) {

    console.log(item);

});