const product={
    title:"monitor",
    price:7000,
};
console.log(product);//ek bar change ho gya like age hua hai change print me whi dikhaega lekin open jb kre mtlb ussi location pr ja kr dekhe wo new value live value hi dikaega)
product.price=9000;//(7000 wali value delete nhi hoti hai garbage me store rhega ek ese hi garbage collector hota hai esi garbage val lo store krne ke liye)
console.log(product);


//mutation
const keyboard=product;//objects are mutable in js//koi copy nhi bnti hai 
keyboard.title="keyboard"//whi address pr jake hmne change kra isiliye same hai dono ka output
console.log(keyboard)
console.log(product)

//yha abhi dict me usi ke andr jakr hm change kre mtlb new dict object nhi bna pr han uske and kisi ek value ko change krne 
//se dict ka address nhi change hua toh const worked
//or han pr and jis bhi key ki value update kiye hai wo value erase nhi hoti hai it just now points to new value
//that we gave

// const student={
//     name:"ajita",
//     age:19,
//     batch:"lecun"
// };
// console.log(student)
// student["name"]="doraemon"
// console.log(student)

//objects can not have duplicate keys
//in this case latest value will be visible
// const stu={
//     name:"ajita",
//     name:"priya",
//     age:19,
//     batch:"lecun"
// };
// console.log(stu)