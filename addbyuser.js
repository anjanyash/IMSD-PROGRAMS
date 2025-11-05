function add() {
    let a = parseInt(prompt("Enter the first number for addition:"));
    let b = parseInt(prompt("Enter the second number for addition:"));
    let c = a + b;
    alert("The sum is " + c);
}

function sub() {
    let a = parseInt(prompt("Enter the first number for subtraction:"));
    let b = parseInt(prompt("Enter the second number for subtraction:"));
    let c = a - b;
}

function mul() {
    let a = parseInt(prompt("Enter the first number for multiplication:"));
    let b = parseInt(prompt("Enter the second number for multiplication:"));
    let c = a * b;
    alert("The product is " + c);
}

function div() {
    let a = parseInt(prompt("Enter the first number for division:"));
    let b = parseInt(prompt("Enter the second number for division:"));
        let c = a / b;
        alert("The quotient is " + c);
}
function simpleinterset() {
    let p = parseFloat(prompt("Enter the principal amount:"));  
    let r = parseFloat(prompt("Enter the rate of interest:"));  
    let t = parseFloat(prompt("Enter the time in years:"));  
    let si = (p * r * t) / 100;  
    alert("The Simple Interest is: " + si);  
    return si;
}
function findbiggest() {
    let a = parseInt(prompt("Enter the first number:"));
    let b = parseInt(prompt("Enter the second number:"));
    let c = parseInt(prompt("Enter the third number:"));
    let biggest;
    if (a >= b && a >= c) {
        biggest = a;
    } else if (b >= a && b >= c) {
        biggest = b;
    } else {
        biggest = c;
    }
    alert("The biggest number is " + biggest);
}
function evenodd() {
    let num = parseInt(prompt("Enter a number:"));  
    if (num % 2 === 0) {  
        alert(num + " is an even number.");  
    } else {  
        alert(num + " is an odd number.");  
    }
    return num;
}
