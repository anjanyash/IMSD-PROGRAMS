
function add() {
    let a = parseFloat(document.getElementById('first').value) || 0;
    let b = parseFloat(document.getElementById('second').value) || 0;
    document.getElementById('result').innerText = a + b;
}
function diff() {
    let a = parseFloat(document.getElementById('first').value) || 0;
    let b = parseFloat(document.getElementById('second').value) || 0;
    document.getElementById('result').innerText = a - b;
}
function mult() {
    let a = parseFloat(document.getElementById('first').value) || 0;
    let b = parseFloat(document.getElementById('second').value) || 0;
    document.getElementById('result').innerText = a * b;
}
function div() {
    let a = parseFloat(document.getElementById('first').value) || 0;
    let b = parseFloat(document.getElementById('second').value) || 0;
    if (b === 0) {
        document.getElementById('result').innerText = 'Error: Division by zero';
    } else {
        document.getElementById('result').innerText = a / b;
    }
}