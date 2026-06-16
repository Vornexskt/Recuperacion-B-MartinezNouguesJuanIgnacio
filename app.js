

    // --- Ejercicio 1: Usuarios y contraseñas ---
    const btnAcceder = document.getElementById('btnAcceder');
    const resultadoAcceso = document.getElementById('resultadoAcceso');

    if (btnAcceder) {
        btnAcceder.addEventListener('click', () => {
            const usuario = document.getElementById('usuario').value.trim();
            const contrasena = document.getElementById('contrasena').value;

            if (usuario === 'admin' && contrasena === '1234') {
                resultadoAcceso.textContent = 'Acceso admin';
            } else if (usuario === 'invitado' && contrasena === '0000') {
                resultadoAcceso.textContent = 'Acceso limitado';
            } else {
                resultadoAcceso.textContent = 'Acceso denegado';
            }
        });
    }

    // --- Ejercicio 2: Array de objetos ---
    const alumnos = [
        { nombre: 'Sofía', nota: 8 },
        { nombre: 'Lucas', nota: 5 },
        { nombre: 'Mateo', nota: 7 }
    ];

    // Calcular el promedio
    let sumaNotas = 0;
    alumnos.forEach(alumno => {
        sumaNotas += alumno.nota;
    });
    const promedio = sumaNotas / alumnos.length;

    // Mostrar en consola 
    console.log(`Promedio: ${promedio}`);
    if (promedio >= 6) {
        console.log('Clase aprobada');
    } else {
        console.log('Clase desaprobada');
    }

    // --- Ejercicio 3: Manipulación del DOM ---
    const btnEvaluar = document.getElementById('btnEvaluar');
    const resultado = document.getElementById('resultado');

    if (btnEvaluar) {
        btnEvaluar.addEventListener('click', () => {
            const inputTexto = document.getElementById('inputTexto').value;

            if (inputTexto.length % 2 === 0) {
                resultado.textContent = 'Longitud par';
            } else {
                resultado.textContent = 'Longitud impar';
            }
        });
    }
