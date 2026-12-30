let num1 = document.getElementById("num1").value;
let num2 = document.getElementById("num2").value;
let output;
if(num1==="" || num2===""){
    alert("Please fill all fields properly");
}3
function add(num1, num2){
    let ans = num1+num2;
    document.getElementById("output").innerHTML =
    "<h3>Sum of the two numbers is:"+ ans +"</h3>";
}
function diff(num1, num2){
    let ans = num1-num2;
    document.getElementById("output").innerHTML =
    "<h3>Difference of the two numbers is:"+ ans +"</h3>";
}
function pro(num1, num2){
    let ans = num1*num2;
    document.getElementById("output").innerHTML =
    "<h3>Multiplication of the two numbers is:"+ ans +"</h3>";
}
function divide(num1, num2){
    let ans = num1/num2;
    document.getElementById("output").innerHTML =
    "<h3>Divison of the two numbers is:"+ ans +"</h3>";
}