let input = document.getElementById("input");

function appendvalue(value){
    input.value += value;
}

function cleardata(){
    input.value = "";
}

function removeone(){
    input.value = input.value.slice(0,-1);
}

function calculate(){
    try{
        input.value = eval(input.value)
    }
    catch{
        input.value = "Error";
    }
}