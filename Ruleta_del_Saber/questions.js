// Banco de preguntas predeterminado para la Ruleta del Saber
const DEFAULT_QUESTIONS = [
  // UNIDAD 1: NÚMEROS NATURALES Y OPERACIONES
  {
    id: "u1-d1",
    year: 1,
    unit: 1,
    category: "definicion",
    question: "¿Cuál es el orden o prioridad al resolver operaciones en un cálculo combinado sin paréntesis?",
    answer: "1° Potencias y raíces, 2° Multiplicaciones y divisiones, 3° Sumas y restas (siempre de izquierda a derecha)."
  },
  {
    id: "u1-d2",
    year: 1,
    unit: 1,
    category: "definicion",
    question: "¿Qué nos indica el exponente en una potenciación?",
    answer: "Indica la cantidad de veces que se debe multiplicar la base por sí misma (por ejemplo, en 3² el exponente 2 indica multiplicar 3 × 3)."
  },
  {
    id: "u1-d3",
    year: 1,
    unit: 1,
    category: "definicion",
    question: "¿Qué es la propiedad distributiva de la multiplicación respecto de la suma y cómo se aplica?",
    answer: "Establece que multiplicar una suma por un número es igual a multiplicar cada sumando por ese número y luego sumar los resultados: a × (b + c) = a × b + a × c."
  },
  {
    id: "u1-d4",
    year: 1,
    unit: 1,
    category: "definicion",
    question: "¿Cuál es el elemento neutro de la multiplicación en los números naturales? ¿Y el de la suma?",
    answer: "El elemento neutro de la multiplicación es el 1 (cualquier número por 1 da el mismo número). El de la suma es el 0 (cualquier número más 0 da el mismo número)."
  },
  {
    id: "u1-d5",
    year: 1,
    unit: 1,
    category: "definicion",
    question: "¿Qué operación es la inversa de la potenciación y en qué consiste?",
    answer: "La radicación. Consiste en encontrar la base que, elevada al índice de la raíz, da como resultado el radicando."
  },
  {
    id: "u1-vf1",
    year: 1,
    unit: 1,
    category: "verdadero_falso",
    question: "\"La resta de dos números naturales siempre da como resultado otro número natural\". ¿Verdadero o Falso? Justificá.",
    answer: "Falso. Si el sustraendo es mayor que el minuendo (por ejemplo, 3 - 5), el resultado no pertenece al conjunto de los números naturales."
  },
  {
    id: "u1-vf2",
    year: 1,
    unit: 1,
    category: "verdadero_falso",
    question: "\"La división por cero no está definida en los números naturales\". ¿Verdadero o Falso? Justificá.",
    answer: "Verdadero. No es posible dividir ningún número por cero, ya que no existe un número que multiplicado por cero dé un resultado distinto de cero."
  },
  {
    id: "u1-vf3",
    year: 1,
    unit: 1,
    category: "verdadero_falso",
    question: "\"Para cualquier número natural 'a', a⁰ = 1 (con a distinto de cero)\". ¿Verdadero o Falso? Justificá.",
    answer: "Verdadero. Por propiedad de las potencias de igual base, todo número natural distinto de cero elevado a la cero es igual a 1."
  },
  {
    id: "u1-vf4",
    year: 1,
    unit: 1,
    category: "verdadero_falso",
    question: "\"La radicación es distributiva respecto de la suma y la resta\". ¿Verdadero o Falso? Justificá.",
    answer: "Falso. Por ejemplo, √(9 + 16) = √25 = 5, pero √9 + √16 = 3 + 4 = 7. Como 5 ≠ 7, no es distributiva."
  },
  {
    id: "u1-vf5",
    year: 1,
    unit: 1,
    category: "verdadero_falso",
    question: "\"La división es una operación asociativa\". ¿Verdadero o Falso? Justificá.",
    answer: "Falso. Si agrupamos diferente cambia el resultado. Ejemplo: (8 ÷ 4) ÷ 2 = 2 ÷ 2 = 1. Pero 8 ÷ (4 ÷ 2) = 8 ÷ 2 = 4. Como 1 ≠ 4, no es asociativa."
  },
  {
    id: "u1-cr1",
    year: 1,
    unit: 1,
    category: "calculo_rapido",
    question: "Resolvé mentalmente: 10 - 2 × 3 + 1",
    answer: "5. Primero la multiplicación: 2 × 3 = 6. Luego: 10 - 6 + 1 = 4 + 1 = 5."
  },
  {
    id: "u1-cr2",
    year: 1,
    unit: 1,
    category: "calculo_rapido",
    question: "Resolvé mentalmente: (5 + 5) × 0 + 3",
    answer: "3. Primero el paréntesis: 5 + 5 = 10. Luego multiplicamos por 0: 10 × 0 = 0. Finalmente sumamos 3: 0 + 3 = 3."
  },
  {
    id: "u1-cr3",
    year: 1,
    unit: 1,
    category: "calculo_rapido",
    question: "Resolvé mentalmente: 2³ + 3²",
    answer: "17. Calculamos las potencias: 2³ = 8 y 3² = 9. Sumamos: 8 + 9 = 17."
  },
  {
    id: "u1-cr4",
    year: 1,
    unit: 1,
    category: "calculo_rapido",
    question: "Resolvé mentalmente: √64 × 2",
    answer: "16. Calculamos la raíz: √64 = 8. Multiplicamos por 2: 8 × 2 = 16."
  },
  {
    id: "u1-cr5",
    year: 1,
    unit: 1,
    category: "calculo_rapido",
    question: "Resolvé mentalmente: 100 ÷ 4 ÷ 5",
    answer: "5. De izquierda a derecha: 100 ÷ 4 = 25. Luego: 25 ÷ 5 = 5."
  },
  {
    id: "u1-es1",
    year: 1,
    unit: 1,
    category: "estrategia",
    question: "Tenés que comprar 15 cuadernos a $120 cada uno. Explicá oralmente cómo harías la cuenta mentalmente rápido sin usar calculadora.",
    answer: "Ejemplos válidos: Multiplicar 120 × 10 = 1200, luego la mitad (120 × 5 = 600) y sumarlos (1200 + 600 = 1800). O bien multiplicar 15 × 12 = 180 y agregarle el cero (1800)."
  },
  {
    id: "u1-es2",
    year: 1,
    unit: 1,
    category: "estrategia",
    question: "Para pagar una compra de $4.500 tenés billetes de $500 y de $1.000. ¿Qué combinaciones posibles podés usar y cuál elegirías para usar la menor cantidad de billetes?",
    answer: "Combinaciones: 4 de $1000 y 1 de $500 (5 billetes - la menor cantidad), 9 de $500, o combinaciones intermedias. Se elige usar la mayor cantidad de billetes grandes."
  },
  {
    id: "u1-es3",
    year: 1,
    unit: 1,
    category: "estrategia",
    question: "Querés repartir 43 caramelos entre 5 amigos de manera equitativa dando la mayor cantidad posible. Explicá cómo pensás el cálculo para saber cuántos le quedan al que reparte.",
    answer: "Se busca el múltiplo de 5 más cercano a 43 sin pasarse, que es 40 (5 × 8 = 40). Le tocan 8 a cada uno. Al que reparte le queda el resto: 43 - 40 = 3 caramelos."
  },
  {
    id: "u1-es4",
    year: 1,
    unit: 1,
    category: "estrategia",
    question: "Tenés que calcular el resultado de 99 × 7. ¿Qué propiedad o estrategia utilizarías para calcularlo mentalmente de forma muy simple?",
    answer: "Estrategia: Pensar 99 como (100 - 1). Aplicar propiedad distributiva: (100 - 1) × 7 = 700 - 7 = 693."
  },
  {
    id: "u1-cc1",
    year: 1,
    unit: 1,
    category: "comodin",
    question: "Un compañero no entiende por qué 2³ no es igual a 2 × 3. ¿Cómo se lo explicarías con un ejemplo claro o dibujando en la pizarra?",
    answer: "Explicar que 2 × 3 es sumar el 2 tres veces (2 + 2 + 2 = 6), mientras que 2³ es multiplicar el 2 tres veces por sí mismo (2 × 2 × 2 = 8). Se puede graficar con ramificaciones o grupos."
  },
  {
    id: "u1-cc2",
    year: 1,
    unit: 1,
    category: "comodin",
    question: "Explicale a un compañero por qué los paréntesis cambian el resultado en 2 × (3 + 4) comparado con 2 × 3 + 4.",
    answer: "Con paréntesis, primero agrupamos y sumamos 3 + 4 = 7, y luego duplicamos todo (da 14). Sin paréntesis, solo duplicamos el 3 (da 6) y luego sumamos 4 (da 10). Los paréntesis agrupan prioridades."
  },
  {
    id: "u1-cc3",
    year: 1,
    unit: 1,
    category: "comodin",
    question: "Un compañero faltó a clase y te pregunta qué significa que la suma sea \"asociativa\". Explicaselo de forma sencilla usando un ejemplo con tres números naturales.",
    answer: "Significa que si tenés que sumar tres números, da lo mismo cuáles sumes primero. Ejemplo: (2 + 3) + 4 = 5 + 4 = 9, y es igual a hacer 2 + (3 + 4) = 2 + 7 = 9."
  },
  {
    id: "u1-cc4",
    year: 1,
    unit: 1,
    category: "comodin",
    question: "Explicale a un compañero qué es la radicación usando la idea de \"desarmar\" o \"hacer el camino inverso\" de una potencia.",
    answer: "Explicar que si 5² = 25 (el camino de ida es multiplicar por sí mismo), la raíz cuadrada √25 busca responder la pregunta inversa: '¿qué número multiplicado por sí mismo da 25?'. La respuesta es 5."
  },

  // UNIDAD 2: DIVISIBILIDAD
  {
    id: "u2-d1",
    year: 1,
    unit: 2,
    category: "definicion",
    question: "¿Qué significa matemáticamente que un número natural sea divisor de otro?",
    answer: "Significa que lo divide de manera exacta, es decir, al realizar la división el resto es cero."
  },
  {
    id: "u2-d2",
    year: 1,
    unit: 2,
    category: "definicion",
    question: "¿Cuál es la diferencia entre un número primo y un número compuesto?",
    answer: "Un número primo tiene exactamente dos divisores distintos (el 1 y sí mismo). Un número compuesto tiene más de dos divisores."
  },
  {
    id: "u2-d3",
    year: 1,
    unit: 2,
    category: "definicion",
    question: "¿Cuál es el único número primo que también es un número par?",
    answer: "El número 2. Todos los demás números pares mayores a 2 tienen al 2 como divisor, por lo que tienen más de dos divisores y son compuestos."
  },
  {
    id: "u2-d4",
    year: 1,
    unit: 2,
    category: "definicion",
    question: "¿Qué nos dice el criterio de divisibilidad por 3?",
    answer: "Un número es divisible por 3 si la suma de sus cifras individuales da como resultado un múltiplo de 3 (ejemplo: en 126, 1+2+6 = 9, que es múltiplo de 3)."
  },
  {
    id: "u2-d5",
    year: 1,
    unit: 2,
    category: "definicion",
    question: "¿Qué significan las siglas mcm (Mínimo Común Múltiplo) y mcd (Máximo Común Divisor)?",
    answer: "mcm: El menor número que es múltiplo común a varios números (distinto de cero). mcd: El mayor número que divide exactamente a varios números a la vez."
  },
  {
    id: "u2-vf1",
    year: 1,
    unit: 2,
    category: "verdadero_falso",
    question: "\"Todos los números impares son números primos\". ¿Verdadero o Falso? Justificá.",
    answer: "Falso. Hay números impares que son compuestos porque tienen más de dos divisores. Por ejemplo, el 9 (divisible por 1, 3 y 9) o el 15 (divisible por 1, 3, 5 y 15)."
  },
  {
    id: "u2-vf2",
    year: 1,
    unit: 2,
    category: "verdadero_falso",
    question: "\"El número 1 es el menor de todos los números primos\". ¿Verdadero o Falso? Justificá.",
    answer: "Falso. El número 1 no es primo (ni tampoco compuesto) porque tiene un solo divisor (él mismo). El menor número primo es el 2."
  },
  {
    id: "u2-vf3",
    year: 1,
    unit: 2,
    category: "verdadero_falso",
    question: "\"Si un número termina en la cifra 0, es divisible por 2, por 5 y por 10 al mismo tiempo\". ¿Verdadero o Falso? Justificá.",
    answer: "Verdadero. Al terminar en cero es par (divisible por 2), termina en cero o cinco (divisible por 5) y termina en cero (divisible por 10)."
  },
  {
    id: "u2-vf4",
    year: 1,
    unit: 2,
    category: "verdadero_falso",
    question: "\"El Mínimo Común Múltiplo (mcm) entre dos números primos diferentes es siempre el producto de ambos\". ¿Verdadero o Falso? Justificá.",
    answer: "Verdadero. Como no comparten divisores en común más que el 1, no se pueden simplificar en sus factores primos, por lo que su menor múltiplo común es su producto directo. Ejemplo: mcm(3,5) = 15."
  },
  {
    id: "u2-vf5",
    year: 1,
    unit: 2,
    category: "verdadero_falso",
    question: "\"Si un número es divisible por 3 y por 4, también debe ser divisible por 12\". ¿Verdadero o Falso? Justificá.",
    answer: "Verdadero. Dado que 3 y 4 son coprimos (su único divisor común es 1), cualquier número divisible por ambos será divisible por su producto, que es 12."
  },
  {
    id: "u2-cr1",
    year: 1,
    unit: 2,
    category: "calculo_rapido",
    question: "¿El número 147 es divisible por 3? Decilo rápido sin hacer la división entera.",
    answer: "Sí. Sumamos sus cifras: 1 + 4 + 7 = 12. Como 12 es múltiplo de 3, entonces 147 es divisible por 3."
  },
  {
    id: "u2-cr2",
    year: 1,
    unit: 2,
    category: "calculo_rapido",
    question: "Encontrá el Mínimo Común Múltiplo (mcm) entre 4 y 6 en menos de 10 segundos.",
    answer: "12. Los múltiplos de 4 son 4, 8, 12, 16... Los de 6 son 6, 12, 18... El menor común es 12."
  },
  {
    id: "u2-cr3",
    year: 1,
    unit: 2,
    category: "calculo_rapido",
    question: "Encontrá el Máximo Común Divisor (mcd) entre 15 y 20 mentalmente.",
    answer: "5. Los divisores de 15 son 1, 3, 5, 15. Los de 20 son 1, 2, 4, 5, 10, 20. El mayor común es 5."
  },
  {
    id: "u2-cr4",
    year: 1,
    unit: 2,
    category: "calculo_rapido",
    question: "¿El número 459 es divisible por 9? Explicá por qué en pocos segundos.",
    answer: "Sí, porque al sumar sus cifras: 4 + 5 + 9 = 18, que es un múltiplo de 9."
  },
  {
    id: "u2-cr5",
    year: 1,
    unit: 2,
    category: "calculo_rapido",
    question: "Mencioná tres números primos que estén entre el 10 y el 20 en un solo intento.",
    answer: "Cualquiera de estos tres: 11, 13, 17 o 19."
  },
  {
    id: "u2-es1",
    year: 1,
    unit: 2,
    category: "estrategia",
    question: "Un faro parpadea cada 8 segundos y otro cada 12 segundos. Acaban de brillar juntos. ¿Cómo plantearías el problema para saber en cuántos segundos volverán a brillar a la vez?",
    answer: "Buscaría el Mínimo Común Múltiplo (mcm) entre 8 y 12. Se listan múltiplos o se descompone: mcm(8, 12) = 24 segundos."
  },
  {
    id: "u2-es2",
    year: 1,
    unit: 2,
    category: "estrategia",
    question: "Querés armar bolsitas sorpresas iguales con 12 chupetines y 18 caramelos de goma, sin que sobre nada. ¿Cómo harías para averiguar el máximo número de bolsitas iguales que podés armar?",
    answer: "Buscaría el Máximo Común Divisor (mcd) entre 12 y 18. Se buscan los divisores comunes y el mayor de ellos es 6. Se pueden armar 6 bolsitas (cada una con 2 chupetines y 3 caramelos)."
  },
  {
    id: "u2-es3",
    year: 1,
    unit: 2,
    category: "estrategia",
    question: "Tenés que averiguar si el número 1.024 es primo. ¿Qué criterio de divisibilidad probarías primero y por qué?",
    answer: "Probaría el criterio del 2. Al terminar en cifra par (4), sé que es divisible por 2. Por lo tanto, al tener más divisores además del 1 y sí mismo, confirmo que NO es primo (es compuesto)."
  },
  {
    id: "u2-es4",
    year: 1,
    unit: 2,
    category: "estrategia",
    question: "Tenés 24 alfajores y querés armar cajas con la misma cantidad en cada una sin que sobre ninguno. ¿Cómo pensarías todas las opciones posibles de cantidad de alfajores por caja?",
    answer: "Buscaría todos los divisores de 24: 1, 2, 3, 4, 6, 8, 12, 24. Las cajas pueden tener cualquiera de esas cantidades (ej: 1 caja de 24, 2 cajas de 12, 3 de 8, 4 de 6, etc.)."
  },
  {
    id: "u2-cc1",
    year: 1,
    unit: 2,
    category: "comodin",
    question: "Explicale a un compañero por qué el número 9 es un número compuesto, a pesar de que es un número impar.",
    answer: "Explicar que ser primo o compuesto no depende de si es par o impar, sino de cuántos divisores tiene. El 9 tiene tres divisores: 1, 3 y 9. Al tener más de dos divisores, es compuesto."
  },
  {
    id: "u2-cc2",
    year: 1,
    unit: 2,
    category: "comodin",
    question: "Un compañero no entiende la diferencia entre \"múltiplo\" y \"divisor\". ¿Qué analogía o ejemplo simple con el número 15 y el 3 usarías para que lo entienda?",
    answer: "Explicarle que 15 es múltiplo de 3 porque es más grande y está en la \"tabla\" del 3 (3 × 5 = 15). Y que 3 es divisor de 15 porque entra exactamente 5 veces en él sin que sobre nada (15 ÷ 3 = 5, resto 0)."
  },
  {
    id: "u2-cc3",
    year: 1,
    unit: 2,
    category: "comodin",
    question: "Un compañero afirma que para saber si un número es divisible por 5 hay que sumar sus cifras (como con el 3). ¿Cómo le explicarías el verdadero criterio de forma sencilla?",
    answer: "Explicar que la suma de cifras solo sirve para el 3 y el 9. Para el 5 es mucho más fácil: solo hay que mirar la última cifra. Si termina en 0 o en 5, es divisible por 5. Si termina en cualquier otra, no."
  },
  {
    id: "u2-cc4",
    year: 1,
    unit: 2,
    category: "comodin",
    question: "Explicale a un compañero para qué sirve y qué significa \"descomponer un número en factores primos\" (factoreo) usando como ejemplo el número 12.",
    answer: "Significa escribir el número como una multiplicación de números que sean primos. Para el 12, podemos dividirlo sucesivamente por primos: 12 ÷ 2 = 6, 6 ÷ 2 = 3, 3 ÷ 3 = 1. Así, 12 se expresa como 2 × 2 × 3 o 2² × 3. Sirve para hallar el mcm y mcd fácilmente."
  },

  
  // ==========================================
  // SEGUNDO AÑO
  // ==========================================
  
  // UNIDAD 1: NÚMEROS ENTEROS Y OPERACIONES
  {
    id: "u1-y2-d1",
    year: 2,
    unit: 1,
    category: "definicion",
    question: "¿Qué es el módulo o valor absoluto de un número entero?",
    answer: "Es su distancia al cero en la recta numérica. Siempre es un valor positivo o cero."
  },
  {
    id: "u1-y2-d2",
    year: 2,
    unit: 1,
    category: "definicion",
    question: "¿Cuál es la regla de los signos para la multiplicación y división de números enteros?",
    answer: "Signos iguales dan resultado positivo (ej: - por - es +). Signos distintos dan resultado negativo (ej: + por - es -)."
  },
  {
    id: "u1-y2-d3",
    year: 2,
    unit: 1,
    category: "definicion",
    question: "¿Qué significa que dos números enteros sean opuestos?",
    answer: "Que tienen distinto signo pero el mismo módulo o valor absoluto (ej: 5 y -5)."
  },
  {
    id: "u1-y2-d4",
    year: 2,
    unit: 1,
    category: "definicion",
    question: "¿Cómo se resuelve la supresión de paréntesis si hay un signo menos delante?",
    answer: "Cambian todos los signos de los términos que están adentro del paréntesis."
  },
  {
    id: "u1-y2-vf1",
    year: 2,
    unit: 1,
    category: "verdadero_falso",
    question: "'El producto de cinco números negativos da como resultado un número positivo.' ¿Verdadero o Falso? Justificá.",
    answer: "Falso. Una cantidad impar de factores negativos da resultado negativo."
  },
  {
    id: "u1-y2-vf2",
    year: 2,
    unit: 1,
    category: "verdadero_falso",
    question: "'La radicación de índice par de un número negativo tiene solución en los números enteros.' ¿Verdadero o Falso? Justificá.",
    answer: "Falso. No existe un número entero que multiplicado por sí mismo una cantidad par de veces dé negativo."
  },
  {
    id: "u1-y2-vf3",
    year: 2,
    unit: 1,
    category: "verdadero_falso",
    question: "'El módulo de -15 es mayor que el módulo de 10.' ¿Verdadero o Falso? Justificá.",
    answer: "Verdadero. |-15| = 15, y 15 es mayor que 10."
  },
  {
    id: "u1-y2-vf4",
    year: 2,
    unit: 1,
    category: "verdadero_falso",
    question: "'La suma de dos números enteros negativos siempre da otro número negativo.' ¿Verdadero o Falso? Justificá.",
    answer: "Verdadero. Al sumar dos deudas (negativos), obtenemos una deuda mayor."
  },
  {
    id: "u1-y2-cr1",
    year: 2,
    unit: 1,
    category: "calculo_rapido",
    question: "Resolvé mentalmente: -8 + 15",
    answer: "7"
  },
  {
    id: "u1-y2-cr2",
    year: 2,
    unit: 1,
    category: "calculo_rapido",
    question: "Resolvé mentalmente: (-4) × (-6)",
    answer: "24"
  },
  {
    id: "u1-y2-cr3",
    year: 2,
    unit: 1,
    category: "calculo_rapido",
    question: "Resolvé mentalmente: -20 ÷ 5",
    answer: "-4"
  },
  {
    id: "u1-y2-cr4",
    year: 2,
    unit: 1,
    category: "calculo_rapido",
    question: "Resolvé mentalmente: (-3)³",
    answer: "-27"
  },
  {
    id: "u1-y2-es1",
    year: 2,
    unit: 1,
    category: "estrategia",
    question: "Tenés que resolver -15 + 20 - 5 + 10. ¿Qué estrategia rápida usarías para no equivocarte?",
    answer: "Agrupar los positivos por un lado y los negativos por otro: (20 + 10) - (15 + 5) = 30 - 20 = 10."
  },
  {
    id: "u1-y2-es2",
    year: 2,
    unit: 1,
    category: "estrategia",
    question: "¿Cómo calcularías rápidamente la raíz cúbica de -64?",
    answer: "Buscando qué número multiplicado por sí mismo 3 veces da 64 (es 4). Como la raíz es impar y el radicando negativo, el resultado es -4."
  },
  {
    id: "u1-y2-cc1",
    year: 2,
    unit: 1,
    category: "comodin",
    question: "Explicale a un compañero por qué restar un número negativo termina siendo equivalente a sumar. Ejemplo: 5 - (-3) = 8.",
    answer: "Porque restar significa sumar el opuesto. El opuesto de -3 es 3. O bien por la regla de los signos: menos adelante de un menos lo convierte en más."
  },
  {
    id: "u1-y2-cc2",
    year: 2,
    unit: 1,
    category: "comodin",
    question: "Un compañero no entiende por qué (-2)⁴ es positivo pero -2⁴ es negativo. ¿Cómo se lo explicás?",
    answer: "En el primero, la base completa es -2 gracias a los paréntesis, y una base negativa a exponente par da positivo. En el segundo, la potencia solo afecta al 2, y el signo menos se mantiene."
  },

  // UNIDAD 2: NÚMEROS RACIONALES
  {
    id: "u2-y2-d1",
    year: 2,
    unit: 2,
    category: "definicion",
    question: "¿Qué es una fracción equivalente y cómo se obtiene?",
    answer: "Son fracciones que representan la misma cantidad. Se obtienen amplificando o simplificando (multiplicando o dividiendo numerador y denominador por un mismo número)."
  },
  {
    id: "u2-y2-d2",
    year: 2,
    unit: 2,
    category: "definicion",
    question: "¿Qué es el inverso multiplicativo de una fracción?",
    answer: "Es la fracción 'dada vuelta'. Al multiplicarla por la original, el resultado es 1. Ej: el inverso de 2/3 es 3/2."
  },
  {
    id: "u2-y2-d3",
    year: 2,
    unit: 2,
    category: "definicion",
    question: "¿Qué significa la 'densidad' de los números racionales?",
    answer: "Que entre dos números racionales distintos, siempre se puede encontrar infinitos números racionales."
  },
  {
    id: "u2-y2-d4",
    year: 2,
    unit: 2,
    category: "definicion",
    question: "¿Qué es el truncamiento y el redondeo de una expresión decimal?",
    answer: "Truncar es cortar el número en una cifra. Redondear es cortarlo pero sumando 1 a la última cifra si la siguiente (que se descarta) es 5 o mayor."
  },
  {
    id: "u2-y2-vf1",
    year: 2,
    unit: 2,
    category: "verdadero_falso",
    question: "'Toda fracción se puede escribir como una expresión decimal finita o periódica.' ¿Verdadero o Falso? Justificá.",
    answer: "Verdadero. Al dividir numerador por denominador el resultado siempre es finito o periódico (nunca irracional)."
  },
  {
    id: "u2-y2-vf2",
    year: 2,
    unit: 2,
    category: "verdadero_falso",
    question: "'La fracción 3/4 es menor que la fracción 2/5.' ¿Verdadero o Falso? Justificá.",
    answer: "Falso. 3/4 es 0.75 y 2/5 es 0.4. Por lo tanto, 3/4 es mayor."
  },
  {
    id: "u2-y2-vf3",
    year: 2,
    unit: 2,
    category: "verdadero_falso",
    question: "'El inverso multiplicativo de -5 es 5.' ¿Verdadero o Falso? Justificá.",
    answer: "Falso. El inverso multiplicativo de -5 es -1/5. El 5 es su número opuesto."
  },
  {
    id: "u2-y2-vf4",
    year: 2,
    unit: 2,
    category: "verdadero_falso",
    question: "'Para sumar fracciones con distinto denominador, solo se suman los numeradores y se suman los denominadores.' ¿Verdadero o Falso?",
    answer: "Falso. Hay que buscar fracciones equivalentes con un denominador común para poder sumar."
  },
  {
    id: "u2-y2-cr1",
    year: 2,
    unit: 2,
    category: "calculo_rapido",
    question: "Resolvé mentalmente: 1/2 + 1/4",
    answer: "3/4"
  },
  {
    id: "u2-y2-cr2",
    year: 2,
    unit: 2,
    category: "calculo_rapido",
    question: "Expresá 0.25 como fracción irreducible.",
    answer: "1/4"
  },
  {
    id: "u2-y2-cr3",
    year: 2,
    unit: 2,
    category: "calculo_rapido",
    question: "Calculá el 20% de 50.",
    answer: "10 (es lo mismo que calcular 1/5 de 50)."
  },
  {
    id: "u2-y2-cr4",
    year: 2,
    unit: 2,
    category: "calculo_rapido",
    question: "Resolvé mentalmente: (2/3) × (3/2)",
    answer: "1 (son inversos multiplicativos)."
  },
  {
    id: "u2-y2-es1",
    year: 2,
    unit: 2,
    category: "estrategia",
    question: "Querés saber cuál es mayor entre 7/8 y 8/9 sin hacer la división. ¿Qué estrategia podrías usar?",
    answer: "A 7/8 le falta 1/8 para llegar al entero (1), y a 8/9 le falta 1/9. Como 1/9 es menor que 1/8, 8/9 está más cerca del 1 y por ende es mayor."
  },
  {
    id: "u2-y2-es2",
    year: 2,
    unit: 2,
    category: "estrategia",
    question: "Te piden calcular mentalmente 50 ÷ 0.5. ¿Qué estrategia usás?",
    answer: "Dividir por 0.5 (que es 1/2) equivale a multiplicar por 2. Entonces 50 × 2 = 100."
  },
  {
    id: "u2-y2-cc1",
    year: 2,
    unit: 2,
    category: "comodin",
    question: "Un compañero no entiende por qué al multiplicar dos fracciones propias (como 1/2 × 1/2) el resultado es MÁS CHICO que las fracciones originales. Explicale.",
    answer: "Porque multiplicar por 1/2 significa buscar 'la mitad de'. Estás calculando 'la mitad de la mitad', lo cual es una porción más pequeña (1/4)."
  },
  {
    id: "u2-y2-cc2",
    year: 2,
    unit: 2,
    category: "comodin",
    question: "Explicale a un compañero de dónde surge una expresión decimal periódica como 0.333... usando el concepto de fracción.",
    answer: "Proviene de dividir 1 por 3 (fracción 1/3). Como el 3 no entra exacto en potencias de 10, la división nunca da resto cero y el número 3 se repite infinitamente."
  }
];
