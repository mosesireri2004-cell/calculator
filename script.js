 const input = document.querySelector("#inputText");

 const calculate = (number) => {
    input.value += number;
 }

 const equal = () => {
    try {
        input.value = eval(input.value);
    }
    catch(err){
        alert("invalid value")
    }
 }

 const clr = () => {
    input.value = "";
 }

 const del = () => {
    input.value = input.value.slice(0, -1);
 }