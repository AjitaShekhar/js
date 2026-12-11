// -------------------------------------------------------------------------------
//taking input in js-prompt()
// -------------------------------------------------------------------------------

// let username=prompt();
// console.log(username);
// alert(`hello ${username}`);  //if we want something as pop up on brower-alert


// let user=prompt("type ur user");

// console.log(user);
// alert(); 

// let username=prompt(); //input by default string as data type

// age=prompt() //string as type
// console.log(`my user is ${username}`);

// alert(`hello ${username}`);

// console.log(age)

// console.log(typeof (age))
// console.log(typeof (username))

// -------------------------------------------------------------------------------
//number method
// -------------------------------------------------------------------------------

// age_num=Number(age);  //but here if uh gave (eg 19 years) output will be NAN (not a number)
// console.log(age_num); //NAN
// console.log(typeof age_num)//Number

//parseInt //age 42kg dale toh nan nhi show krega bs kg ko hta dega(pehla number hai rkh lo dusra hai rkh lo tesra nhi hai toh loop break or age nhi jaega agr uske age number bhi ho toh)
// let weight=prompt("whats ur weight")
// let weight_int=parseInt(weight)
// console.log(weight_int)
// console.log(typeof weight_int)//first position pr hi charater toh nan aa jaega


// let weight=prompt("whats ur weight")//float de dita to int value hi aaega
// let weight_int=parseInt(weight)//yha float denge toh int me convert
// console.log(weight_int)//returns int value and type as number
// console.log(typeof weight_int)
// console.log(weight)
// console.log(typeof weight)


//parseFloat
// let marks=prompt("whats ur marks")
// let marks_float=parseFloat(marks)
// console.log(marks_float)//returns float value and type as number
// console.log(typeof marks_float)

//Math functions
// console.log(Math.round(42.244))
// console.log(Math.round(42.644))
// console.log(Math.ceil(42.244))
// console.log(Math.floor(42.244))
// console.log(Math.min(3,4))
// console.log(Math.max(3,4))


store1 =alert("hello")
console.log(store1) //undefined(esa kuch python me hota hai toh none return krta hai eg.sort() wala function)
store2 =prompt()
console.log(store2) //returns what uh give in prompt