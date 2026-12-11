// ===== Simulador de Ejecución QA =====
// Constantes: valores que no cambian
const NOMBRE_APP = "Simulador de Ejecución QA";
const MAXIMO_CASOS = 20;
const MINIMO_RELEASE = 90;   // % para aprobar el release
const MINIMO_REVISION = 70;  // % para pedir revisión

// Variables: valores que van cambiando
let tester = "";
let cantidadCasos = 0;
let aprobados = 0;
let fallidos = 0;
let bloqueados = 0;

console.log("=== " + NOMBRE_APP + " ===");

// 1. Pedir el nombre (do...while: se ejecuta al menos una vez)
do {
  tester = prompt("¿Cómo te llamás?");
  if (tester === null || tester.trim() === "") {
    alert("El nombre no puede estar vacío.");
  }
} while (tester === null || tester.trim() === "");

// 2. Pedir la cantidad de casos y validar que sea un número correcto
do {
  cantidadCasos = parseInt(prompt("¿Cuántos casos de prueba vas a ejecutar? (1 a " + MAXIMO_CASOS + ")"));
  if (isNaN(cantidadCasos) || cantidadCasos < 1 || cantidadCasos > MAXIMO_CASOS) {
    alert("Ingresá un número válido entre 1 y " + MAXIMO_CASOS + ".");
  }
} while (isNaN(cantidadCasos) || cantidadCasos < 1 || cantidadCasos > MAXIMO_CASOS);

// 3. Ejecutar cada caso (for: sabemos cuántas veces repetir)
for (let i = 1; i <= cantidadCasos; i++) {
  let resultadoValido = false;

  // while: repite hasta que la opción sea válida
  while (!resultadoValido) {
    const respuesta = prompt("Caso " + i + " de " + cantidadCasos +
      "\nResultado: A = Aprobado | F = Fallido | B = Bloqueado");

    let opcion = "";
    if (respuesta !== null) {
      opcion = respuesta.trim().toUpperCase();
    }

    // switch: menú de opciones fijas
    switch (opcion) {
      case "A":
        aprobados++;
        console.log("Caso " + i + ": ✅ Aprobado");
        resultadoValido = true;
        break;
      case "F":
        fallidos++;
        console.log("Caso " + i + ": ❌ Fallido");
        resultadoValido = true;
        break;
      case "B":
        bloqueados++;
        console.log("Caso " + i + ": ⛔ Bloqueado");
        resultadoValido = true;
        break;
      default:
        alert("Opción inválida. Escribí A, F o B.");
    }
  }
}

// 4. Calcular el resultado
const porcentaje = (aprobados / cantidadCasos) * 100;

// 5. Veredicto final (if / else if / else)
let veredicto = "";
if (porcentaje >= MINIMO_RELEASE && bloqueados === 0) {
  veredicto = "✅ Listo para release";
} else if (porcentaje >= MINIMO_REVISION) {
  veredicto = "⚠️ Requiere revisión antes del release";
} else {
  veredicto = "❌ No apto: reportar los bugs al equipo de desarrollo";
}

// 6. Mostrar resultados
const resumen = "Tester: " + tester +
  "\nCasos ejecutados: " + cantidadCasos +
  "\nAprobados: " + aprobados +
  " | Fallidos: " + fallidos +
  " | Bloqueados: " + bloqueados +
  "\nPorcentaje de aprobación: " + porcentaje.toFixed(1) + "%" +
  "\nVeredicto: " + veredicto;

console.log("--- Resumen ---");
console.log(resumen);
alert(resumen);
