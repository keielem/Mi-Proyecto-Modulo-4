//Lección 1: escribir un mensaje en la consola://

console.log("Lección !");

const frase = prompt(`escriba una frase que le guste`);
alert(`"${frase}", ¡Qué gran inspiración!`);
console.log("Bienvenido(a)" + " " + frase);

/*lección 2: Definir variables utilizando let y const. (en archivo calculadora version con  if else) */

console.log("----Lección 2----");


prompt("Bienvenido a la calculadora. Ingrese su nombre para comenzar");

let numero1 = parseFloat(prompt("Ingrese el primer numero"));

let numero2 = parseFloat(prompt("Ingrese el segundo numero"));

let operacion = prompt("Ingrese una operación: suma, resta, multiplicacion o division. Si desea finalizar, escriba 'salir'.");

if (
  !isNaN(numero1) &&
  !isNaN(numero2) &&
  typeof numero1 === 'number' &&
  typeof numero2 === 'number')
  {
    switch (operacion) {
        case "suma":
            alert("el resultado de la suma es: " + (numero1 + numero2));
            break;
        case "resta":
            alert("el resultado de la resta es: " + (numero1 - numero2));
            break;
        case "multiplicacion":
            alert("el resultado de la multiplicacion es: " + (numero1 * numero2));
            break;
        case "division":
            if (numero2 === 0) {
                alert("No se puede dividir por cero");
            } else {
                alert("el resultado de la division es: " + (numero1 / numero2));
            }
            break;
        case "salir":
            alert("Gracias por usar la calculadora. ¡Hasta luego!"); 
            break;   
        default:
            alert("Operación no válida");
    }}

console.log("Gracias por usar la calculadora. ¡Hasta luego!");

console.log("----Lección 3-----");

/* lección 3: crear un arreglo con una lista de elementos. Usar For y While para recorrerlos */

let frutas = ["manzana", "frambuesa", "platano", "uva", "ciruela"];

for (let i = 0;  i < frutas.length; i++){
    console.log(frutas[i]);
}

let compras = ["apio", "zanahoria", "manzana", "lechuga", "uva"];

let i = 0;
while ( i < compras.length){
    console.log(compras[i]);
    i++;
}

let frutasCompradas = frutas.filter(fruta => compras.includes(fruta) );
console.log( frutasCompradas);


/* lección 4: crea una funcion para cada operacion matemática*/

console.log("----Lección 4----");

const suma = (numero1, numero2) => `el resultado es ${numero1 + numero2}`;
 
const resta = (numero1,numero2) => `el resultado de la resta es ${numero1 - numero2}`;  

const multiplicar = (numero1,numero2) => `el resultado de la multiplicacion es ${numero1 * numero2}`; 

const dividir = (numero1,numero2) => {
    if (numero2 = 0){
        console.warn("no se puede dividir por 0");
    }
    return `el resultado de la division es ${numero1 / numero2}`; 
    

}

const calculo = (numero1, numero2, operacion) => operacion(numero1,numero2)

console.log(calculo(2,3,suma));


/*leccion 5: crear un objeto con valores. Implementar metodos dentro de un
objeto. Y usar un arreglo de objeto y recorrerlo con map() o forEach()*/ 

console.log("-----Lección 5------");

let nuevoEmpleado = {
    nombre: "Clark",
    profesion: "periodista",
    sector: "sucesos",

    credencial: function () {
    console.log(this.profesion);
}
}

nuevoEmpleado.credencial();

let perros = [

{ raza: "Akita",
    dueño: "Demian",
},

{ raza: "BoderCollie",
    dueño: "Matt",

},

{ raza: "Terranova",
    dueño: "Logan",

}
];

//para ForEach//

perros.forEach((mascota) => { console.log(`${mascota.dueño} tiene a su perro ${mascota.raza} saludable`);
});


//usando map()//

const mascotas = perros.map(perrito => perrito.raza);

console.log(mascotas);
   




