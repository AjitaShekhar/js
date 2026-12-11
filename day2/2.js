// console.log("hello");
// const studentname="ajita";
// const city="delhi";
// const college="zenith";
// const rollno="261400255";


const student={
    studentname:"shinchan",
    city:"katsukabe",
    college:"fatuba kindegarden",
    rollno:"261400255",
};

// console.log(typeof (CRUD));
// console.log(student);
// console.log(typeof(student));     //object


//READ

// console.log(student.studentname);
// console.log(student["studentname"]);


//CREATE(new create nhi hai toh)

// student.country="Japan"
// student["country"]="china"
// console.log(student)


//UPDATE(exist nhi hai toh kra denge hai to update kr denge)

// const obj={
    // title:"hello",
// };
// console.log(obj)
// obj["title"]="hi"
// console.log(obj)

//error
// const obj=90;


//DELETE

// delete obj.title;
// console.log(obj)

const POLICAD_QUESTION_DATA = {
  "products": [
    {
      "id": 26,
      "title": "Green Chili Pepper",
      "price": 0.99
    },
    {
      "id": 27,
      "title": "Honey Jar",
      "price": 6.99
    },
    {
      "id": 28,
      "title": "Ice Cream",
      "price": 5.49
    },
    {
      "id": 29,
      "title": "Juice",
      "price": 3.99
    },
    {
      "id": 30,
      "title": "Kiwi",
      "price": 2.49
    },
    {
      "id": 31,
      "title": "Lemon",
      "price": 0.79
    },
    {
      "id": 32,
      "title": "Milk",
      "price": 3.49
    },
    {
      "id": 33,
      "title": "Mulberry",
      "price": 4.99
    },
    {
      "id": 34,
      "title": "Nescafe Coffee",
      "price": 7.99
    },
    {
      "id": 35,
      "title": "Potatoes",
      "price": 2.29
    }
  ],
  "total": 194,
  "skip": 25,
  "limit": 10
};

const data = POLICAD_QUESTION_DATA;

// let i=0
// sum=0
// max=0
// items=data.products;
// const n=items.length
// while(i<n){
//     console.log(items[i].title,':',Math.round(items[i]["price"]));
//     console.log(items[i]["price"])
//     sum+=items[i].price
//     if(items[i].price>max){
//         max=items[i].price
//     }
//     i+=1
// }
// console.log(sum)
// console.log(max)


// let i=0;
// mx=0;
// items=data.products;
// const n=items.length;
// while(i<n){
//     if(items[i].price>mx){
//         mx=items[i].price;
//         mxitems=items[i].title;
//     }
//     i++;
// }
// console.log(mx);
// console.log(mxitems);

// i=0
// while(i<n){
//     if(mx==items[i].price){
//         console.log(items[i].title)
//     }
//     i++;
// }

student={
    city:"delhi",
    roll:2,
    hobbies:['p','s'],
}
i=0
const{hobbies}=student    //location dono(upr or neche) ka alg bs value same
n=hobbies.length
while(i<n){
    console.log(hobbies[i])
    i++
}


// const fruits = ["Apple","Banana","Mango"]
// const [first, second] = fruits;
// console.log(first, second);