function clearAll (){
    document.getElementById("numberinput").value = ""
}
numberinput = document.getElementById("numberinput")
numberinput.value = numberinput.value + ""
function opretorclick(opret) {
    var input = document.getElementById("numberinput");
    if (!input) return;
    input.value += (opret);
}
function numberclick(num){
    var input = document.getElementById("numberinput");
    if (!input) return;
    input.value += (num);
  }
function getresult() {
    var input  = document.getElementById("numberinput")
    var exp = input.value;

    if (exp.includes("+")) {
        var parts =  exp.split("+")
        var result = Number(parts[0]) + Number(parts[1])
        input.value = result;
    }
    else if (exp.includes("*")) {
        var parts = exp.split("*")
        var result = Number(parts[0]) * Number(parts[1])
        input.value = result;
    } 
    else if (exp.includes("-")) {
        var parts = exp.split("-")
        var result = Number(parts[0]) - Number(parts[1])
        input.value = result;
    } 
    else if (exp.includes("/")) {
        var parts = exp.split("/")
        var result = Number(parts[0]) / Number(parts[1])
        input.value = result;
    } 
    else if (exp.includes("%")) {
        var parts = exp.split("%")
        var result = Number(parts[0]) % Number(parts[1])
        input.value = result;
    } 
    else if (exp.includes(".")) {
        var parts = exp.split(".")
        var result = Number(parts[0]) . Number(parts[1])
        input.value = result;
    } 
    
    else {
        input.value = Error
    }
}  
 
//toogle
var icon = document.getElementById("icon");
icon.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");


    gsap.fromTo(icon,
        { rotation: 0, scale: 1 },
        { rotation: 180, scale: 1.3, duration: 0.4, ease: "power2.out" }
    );

    if (document.body.classList.contains("dark-mode")) {
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
    } else {
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
    }
})

