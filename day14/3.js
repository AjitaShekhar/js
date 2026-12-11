//===================================================================================
// Character counter
//===================================================================================
function pressed(event) {

    const input = document.getElementById("msg");

    const count = document.getElementById("count");

    count.innerText = input.value.length + " / 50";

}

