let val1=0
let val2=0
let val3=0
let res=0
function handleInput1(e){
    val1=e.target.value
}
function handleInput2(e){
    val2=e.target.value
}
function handleInput3(e){
    val3=e.target.value
}
function handleResult(){
    res=Number(val1)*Number(val2)-(Number(val1)*Number(val2))*10/100
    
    output=document.getElementById("final")
    output.innerText=res
}