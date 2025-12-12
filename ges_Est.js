const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let estudiantes = [];


function calcularPromedio(notas) {
    let suma = 0;
    for (let i = 0; i < notas.length; i++) {
        suma += notas[i];
    }
    return suma / notas.length;
}


function mostrarMenu() {
    console.log("\n--- Menú de Gestión de Estudiantes ---");
    console.log("1. Agregar Estudiante");
    console.log("2. Buscar Estudiante por nombre");
    console.log("3. Listar todos los estudiantes");
    console.log("4. Salir");

    rl.question("Seleccione una opción: ", function(opcion) {
        if (opcion === '1') {
            registrarEstudiante();
        } else if (opcion === '2') {
            buscarEstudiante();
        } else if (opcion === '3') {
            listarEstudiantes();
        } else if (opcion === '4') {
            rl.close();
        } else {
            console.log("Opción no válida.");
            mostrarMenu();
        }
    });
}


function registrarEstudiante() {
    rl.question("Nombre: ", function(nombre) {

        rl.question("Edad: ", function(edad) {

            rl.question("¿Cuántas notas ingresará?: ", function(cantidadNotas) {

                let notas = [];
                let contador = 0;
                cantidadNotas = Number(cantidadNotas);

                function ingresarNota() {
                    if (contador < cantidadNotas) {
                        rl.question(`Nota ${contador + 1}: `, function(n) {
                            notas.push(Number(n));
                            contador++;
                            ingresarNota();
                        });
                    } else {
                        const promedio = calcularPromedio(notas);
                        const estado = promedio >= 60 ? "Aprobado" : "Reprobado";

                        estudiantes.push({
                            nombre: nombre,
                            edad: Number(edad),
                            notas: notas,
                            promedio: promedio,
                            estado: estado
                        });

                        console.log(`Estudiante ${nombre} registrado.`);
                        mostrarMenu();
                    }
                }

                ingresarNota();
            });
        });
    });
}


function buscarEstudiante() {
    rl.question("Nombre a buscar: ", function(nombre) {

        const encontrado = estudiantes.find(est =>
            est.nombre.toLowerCase() === nombre.toLowerCase()
        );

        if (encontrado) {
            console.log(`\nNombre: ${encontrado.nombre}`);
            console.log(`Edad: ${encontrado.edad}`);
            console.log(`Notas: ${encontrado.notas.join(", ")}`);
            console.log(`Promedio: ${encontrado.promedio}`);
            console.log(`Estado: ${encontrado.estado}`);
        } else {
            console.log("Estudiante no encontrado.");
        }

        mostrarMenu();
    });
}


function listarEstudiantes() {
    if (estudiantes.length === 0) {
        console.log("No hay estudiantes registrados.");
    } else {
        estudiantes.forEach((est, i) => {
            console.log(`\nEstudiante ${i + 1}`);
            console.log(`Nombre: ${est.nombre}`);
            console.log(`Edad: ${est.edad}`);
            console.log(`Notas: ${est.notas.join(", ")}`);
            console.log(`Promedio: ${est.promedio}`);
            console.log(`Estado: ${est.estado}`);
        });
    }
    mostrarMenu();
}


mostrarMenu();





