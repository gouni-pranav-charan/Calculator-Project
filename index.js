function cal(a){
    document.getElementById("display").value+=a;
}

function calculate(){
    let result=eval(document.getElementById("display").value);
    document.getElementById("display").value= result;
}

function clearDisplay(){
    document.getElementById("display").value="";
}