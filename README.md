# simulador-ejecucion-qa

Pre-entrega 2 del curso de JavaScript de Coderhouse: **Simulador de Ejecución QA**.

Es la evolución de mi [Pre-entrega 1](https://github.com/Juan-Elias-Rodriguez/primer-script-js). Ahora valida los datos con bucles y condicionales y corrige los bugs que documenté en esa entrega.

## ¿Qué simula?

La ejecución de un ciclo de pruebas, como lo hace un QA Tester antes de un release:

1. Pide el nombre del tester. Si está vacío o se cancela, lo vuelve a pedir.
2. Pide cuántos casos de prueba se van a ejecutar (de 1 a 20). Si no es un número válido, lo vuelve a pedir.
3. Para cada caso, pide el resultado: **A** = Aprobado, **F** = Fallido, **B** = Bloqueado.
4. Calcula el porcentaje de aprobación y da un veredicto:

| Condición | Veredicto |
|-----------|-----------|
| 90% o más y ningún caso bloqueado | ✅ Listo para release |
| 70% o más | ⚠️ Requiere revisión antes del release |
| Menos de 70% | ❌ No apto: reportar los bugs al equipo de desarrollo |

## Conceptos aplicados

- `const` y `let` (sin `var`).
- **Condicionales:** `if`, `else if`, `else` y `switch` (menú A / F / B).
- **Bucles:** `do...while` para validar datos, `for` para recorrer los casos y `while` para repetir hasta recibir una opción válida.
- **Bucles con condicionales adentro:** `if` dentro de `do...while` y `switch` dentro de `while` dentro de `for`.
- Entrada con `prompt()` y salida con `alert()` y `console.log()`.
- Script externo en `js/main.js`, enlazado en el `<head>` con `defer`.

## Cómo probarlo

1. Descargá o cloná el repositorio.
2. Abrí `index.html` en el navegador.
3. Respondé las preguntas.
4. Presioná **F12** → pestaña **Console** para ver el detalle de cada caso.

## Casos de prueba ejecutados

| # | Entrada | Resultado esperado | Estado |
|---|---------|--------------------|--------|
| 1 | 5 casos: A, A, A, A, A | 100.0% → ✅ Listo para release | ✅ OK |
| 2 | 4 casos: A, A, A, F | 75.0% → ⚠️ Requiere revisión | ✅ OK |
| 3 | 3 casos: A, F, B | 33.3% → ❌ No apto | ✅ OK |
| 4 | Nombre vacío o Cancelar | Aviso y vuelve a pedir el nombre | ✅ OK |
| 5 | Cantidad "diez", 0 o 25 | Aviso y vuelve a pedir la cantidad | ✅ OK |
| 6 | Resultado "X" o vacío | Aviso y vuelve a pedir el resultado | ✅ OK |

## Bugs corregidos de la Pre-entrega 1

| Bug | Corrección |
|-----|------------|
| Cancelar mostraba "Hola null… NaN" | `do...while` que no avanza hasta tener un nombre |
| Letras en vez de números daban `NaN` | Validación con `isNaN()` |
| 0 casos daba división por cero | La cantidad mínima es 1 |
| Más aprobados que totales | Cada caso se carga uno por uno, así que no puede pasar |

---

Autor: **Juan Elías Rodríguez**, QA Tester Manual certificado · Aprendiendo JavaScript rumbo a QA Automation.
[LinkedIn](https://www.linkedin.com/in/juan-elias-rodriguez-in)
