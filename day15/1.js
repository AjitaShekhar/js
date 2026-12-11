let val1=0
let val2=0
let op="+"
let res=0
function handleInput1(e){
    val1=e.target.value
}
function handleInput2(e){
    val2=e.target.value
}
function handleResult(){
    op=document.getElementById("op").value;

    if(op=="+"){
        res=Number(val1)+Number(val2)
    }
    else if(op=="-"){
        res=Number(val1)-Number(val2)
    }
    else if(op=="*"){
        res=Number(val1)*Number(val2)
    }
    else if(op=="/"){
        res=Number(val1)/Number(val2)
    }
    const output=document.getElementById("output")
    output.innerText=res
}