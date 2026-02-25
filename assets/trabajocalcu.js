let operacion = "";

while (operacion !== "salir") {

    alert("Bienvenido a nuestra calculadora virtual");

    let numero1 = parseFloat(prompt("Ingrese el primer número:"));
    let numero2 = parseFloat(prompt("ingrese el segundo número:"));

    operacion = prompt("Ingrese la operación que desea realizar en símbolos (+, -, *, /) o escriba 'salir' para finalizar:");
    
    let resultado;

    if (operacion === "+") {
        resultado = numero1 + numero2;
        console.log(`El resultado de la suma es: ${resultado}`);
        alert(`El resultado de la suma es: ${resultado}`);

    } else if (operacion === "-") {
        resultado = numero1 - numero2;
        console.log(`El resultado de la resta es: ${resultado}`);
        alert(`El resultado de la resta es: ${resultado}`);
        
    } else if (operacion === "*") {
        resultado = numero1 * numero2;
        console.log(`El resultado de la multiplicación es: ${resultado}`);
        alert(`El resultado de la multiplicación es: ${resultado}`);

    } else if (operacion === "/") {
        if (numero2 !== 0) {
            resultado = numero1 / numero2;
            console.log(`El resultado de la división es: ${resultado}`);
            alert(`El resultado de la división es: ${resultado}`);
        } else {
            console.log("Error: No se puede dividir por cero.");
        }
    } else if (operacion === "salir") {
        alert("Gracias por utilizar la calculadora");
    }
}

