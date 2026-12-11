count=0
function increase(){
    count++
    const timer=document.getElementById("time")
    timer.textContent=count
}
function reset() {
    count = 0;
    const msg = document.getElementById("time");
    msg.innerText = count;
}