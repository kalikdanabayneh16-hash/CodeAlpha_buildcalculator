let display = document.getElementById("display");


function append(value){
    display.value += value;
}


function clearDisplay(){
    display.value = "";
}

function deleteLast(){
    display.value = display.value.slice(0, -1);
}

function calculate(){
    try{
        display.value = eval(display.value);
    } catch{
        display.value = "Error";
    }
}

document.addEventListener("keydown", function(e){

    if("0123456789+-*/.".includes(e.key)){
        append(e.key);
    }

    else if(e.key === "Enter"){
        e.preventDefault();
        calculate();   // ✅ THIS MUST RUN
    }

    else if(e.key === "Backspace"){
        deleteLast();
    }

    else if(e.key === "Escape"){
        clearDisplay();
    }
});