//--------------------------------------------------------------
//FUNCTION
//--------------------------------------------------------------

// function greet(){
//     console.log("hello world");
// }


//define krne se code run nhi hota call krne se run hota hai

// //invocation / run
// greet();
// greet();
// greet();
// greet();


// //here username is a parameter
// function greet(username){
//     console.log(`hello ${username}!`);
// }
// //here Ajay is argument
// greet("Ajay");
// greet(); //hello undefined

//--------------------------------------------------------------
//RETURN STATEMENT
//--------------------------------------------------------------

// function add(a,b){
//     console.log(a+b);//print kra dega but return nhi krega koi value
// }
// let result=add(2,3);  //kuch return nhi kra add yha toh undefined store hoga
// console.log(result); //undefined
// console.log(add(10,20)*2) //NAN

// console.log(add(2,3))//add(2,3) print 5 kr dega pr console pora undefined dega bcz kuch return nhi hoga
//toh uha undefined*2 hai toh NAN dega

// function sum(a, b) {
//     return a + b;
// }
// let answer = sum(2, 3);
// console.log(answer);
// console.log(sum(10, 20) * 2);

// function check() {
// return "done";
// console.log("Will this print?");//return likhne ke bad wo value return hoke function khtm ho jata hai
// }
// console.log(check());//output done dega


//--------------------------------------------------------------
//IMPORTANT
//--------------------------------------------------------------

// function introduce(name, city) {
//     console.log(`${name} lives in ${city}`);
// }
// introduce("Ajay");
// introduce("Ajay","Pune","India");//extra arguments are discarded(error nhi aaega yha jaise python me aa rha tha)


// function welcome(username = "Guest") { //ese hm default value dete hai jb hm koi hi argument nhi dalenge toh default argument aa jaega 
// console.log(`Welcome, ${username}!`);//yha name ke pehle kbhi let const nhi likhna hota hai bcz wo parameter hai or use strict bhi upr dalte ho tb bhi nhi likhna hota let const wagera
// }
// welcome("Ravi");
// welcome();
//jb hm function ke andr const use krte hai toh hm usko bar bar use krte hai bar bar wo redeclare hota hai jb bhi call jati hai function
//ko fir bhi wo chl jata hai kyunki stack hota hai function or ek bar call ho gyi function ka kam ho gya toh wo function memory se hat jata hai



// function check(n){
//     n=20
//     console.log(n);
//     return n;
// }
// let n=10
// console.log(n)
// check()
//yha dono alg alg n hai


// function gradeFromMarks(marks){
//     if(marks>=90){
//         return "A";
//     }
//     else if(marks>=75){
//         return "B";
//     }
//     else if(marks>=50){
//         return "C";
//     }
//     else{
//         return "F";
//     }
// }
// console.log(gradeFromMarks(90)) //sare me if likhe toh sb chlta hai lekin yha frk nhi pdega bcz
//  return likh diye hai toh return ke age wo function execuute nhi hoga

// function show() {
//   console.log(user);
// }

// show();              // ReferenceError: Cannot access 'user' before initialization
// let user = "Riya";


// function show() {
//   console.log(user);
// }

// show();              // undefined
// var user = "Riya";



//concept jha pr conflict krta hai (compiler sare functions ko upr krta hai pehle)
// show();               // works!

// function show() {
//   console.log("Hello");
// }

// show();               // error

// const show = function () {
//   console.log("Hello");
// };

console.log("----- START -----");
let a = 2;
var b = 3;
console.log(a, b);
function multiplyByTwo(n) {
    console.log("----- INSIDE FUNCTION -----");
    let result = n * 2;
    console.log("----- FUNCTION ABOUT TO RETURN RESULT -----");
    return result;
    console.log("----- FUNCTION COMPLETED -----");
}
console.log("----- MID -----");
let c = multiplyByTwo(a);
console.log(c);
console.log("----- END -----");