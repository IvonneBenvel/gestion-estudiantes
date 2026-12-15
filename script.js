// PASO 1: funcion constructora Estudiante
    /*Crea un objeto Estudiante que tenga las siguientes propiedades: 
    o nombre (cadena de texto) 
    o edad (número) 
    o calificaciones (array de números)*/

function Estudiante(nombre, edad, calificaciones){
    this.nombre = nombre;
    this.edad = edad;
    this.calificaciones = calificaciones;
}


// PASO 2: funcion  mostrarInfoEstudiante()
    /* Crea una función mostrarInfoEstudiante() que acepte un objeto Estudiante 
    como parámetro y muestre su información en la consola.*/


function mostrarInfoEstudiante(estudiante){
    console.log("Nombre: " + estudiante.nombre);
    console.log("Edad: " + estudiante.edad);
    console.log("Calificaciones: " + estudiante.calificaciones.join(", "));  // como calificaciones se convertirá en un array le pongo join por estetica patra que me coja la separación que le ponga en calificaciones en su valor//
    console.log("----------------------");
}


//PASO 3: función calcularPromedio()*
    /*Crea una función calcularPromedio() que acepte un objeto Estudiante y 
    devuelva el promedio de sus calificaciones.*/

function calcularPromedio(estudiante){
    if (estudiante.calificaciones.length === 0){
        return 0;
    }
    const suma = estudiante.calificaciones.reduce((acumulador, nota) => acumulador + nota, 0);
    return suma / estudiante.calificaciones.length;
}


//PASO 4: función agregarCalificacion()
    /* Crea una función agregarCalificacion() que acepte un objeto Estudiante y una 
    nueva calificación, y la añada a su lista de calificaciones. */

function agregarCalificacion(estudiante, nuevaCalificacion){
        estudiante.calificaciones.push(nuevaCalificacion);
}


//PASO 5: crear varios objetos
    /* Crea varios objetos Estudiante y prueba las funciones con ellos.*/

const estudiante1 = new Estudiante("Ivonne Benites", 46, [7, 8, 6]);
const estudiante2 = new Estudiante("Maria López", 24, [9.5, 6, 8]);
const estudiante3 = new Estudiante("Jose García", 19, [7, 8.5, 8]);

// prueba de funcion mostrarEstudiante()

mostrarInfoEstudiante(estudiante1);
mostrarInfoEstudiante(estudiante2);
mostrarInfoEstudiante(estudiante3);

//prueba de calcularPromedio()

//console.log(`Promedio de ${estudiante1.nombre} : ${calcularPromedio(estudiante1).toFixed(2)}`);
console.log("Promedio de: " + estudiante1.nombre + " : " +  calcularPromedio(estudiante1).toFixed(2));
console.log(`Promedio de ${estudiante2.nombre} : ${calcularPromedio(estudiante2).toFixed(2)}`);
console.log(`Promedio de ${estudiante3.nombre}: ${calcularPromedio(estudiante3).toFixed(2)}`);

//prueba de agregarCalificacion()

agregarCalificacion(estudiante1, 10);
agregarCalificacion(estudiante2, 9);
agregarCalificacion(estudiante3, 8);

console.log("\nDEspués de añadir una nueva nota a Ivonne:");
mostrarInfoEstudiante(estudiante1);
console.log(`Nuevo promedio de ${estudiante1.nombre} : ${calcularPromedio(estudiante1).toFixed(2)}`);

console.log("\nDespués de añadir una nueva nota a MAría:");
mostrarInfoEstudiante(estudiante2);
console.log(`Nuevo promedio de ${estudiante2.nombre} : ${calcularPromedio(estudiante2).toFixed(2)}`);

console.log("\nDEspués de añadir una nueva nota a Jose:");
mostrarInfoEstudiante(estudiante3);
console.log(`Nuevo promedio de ${estudiante3.nombre} : ${calcularPromedio(estudiante3).toFixed(2)}`);


