// const box = document.getElementById("box");

// async function getData(){
//     const response=await fetch("https://dummyjson.com/products?limit=0")
//     const data = await response.json();
//     // console.log(data)
//     // console.log(data.products)
//     // console.log(data.products[0])
//     const products=data.products
//     products.forEach(function(product){
//         // console.log(product)
//         console.log(product.title);
//         console.log(product.price);
//         console.log(product.description);
//         console.log(product.category);
//     })
// }
// getData()

// const box=document.getElementById("box")
// async function getData(){
//     const response=await fetch("https://dummyjson.com/products?limit=0")
//     const data =await response.json()
//     const product=data.products[0]
//      box.innerHTML = `
//         <div>
//             <img src="${product.thumbnail}" width="200">
//             <h2>${product.title}</h2>
//             <p>${product.description}</p>
//             <h3>Price: $${product.price}</h3>
//             <p>Category: ${product.category}</p>
//         </div>
//     `;
// }
// getData()

const box=document.getElementById("box")
async function getData(){
    const response=await fetch("https://dummyjson.com/products?limit=0")
    const data =await response.json()
    const products=data.products
    products.forEach(function(product){
         box.innerHTML += `
        <div>
            <img src="${product.thumbnail}" width="200">
            <h2>${product.title}</h2>
            <p>${product.description}</p>
            <h3>Price: $${product.price}</h3>
            <p>Category: ${product.category}</p>
        </div>
    `;
    })
}
getData()