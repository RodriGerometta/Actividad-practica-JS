// 1. Escribe un programa de una sola línea que haga que aparezca en la pantalla un
// alert que diga “Hello World”.
// alert("Hello World");

// 2. Escribe un programa de una sola línea que escriba en la pantalla un texto que
// diga “Hello World” (document.write).
// document.write("Hello World");

// 3. Escribe un programa de una sola línea que escriba en la pantalla el resultado
// de sumar 3 + 5.
// document.write("3 + 5 = ", 3+5);

// 4. Escribe un programa de dos líneas que pida el nombre del usuario con un
// prompt y escriba un texto que diga “Hola nombreUsuario”
// let nombreUsuario = prompt("Ingrese nombre de usuario: ");
// document.write("Hola ", nombreUsuario);

// 5. Escribe un programa de tres líneas que pida un número, pida otro número y
// escriba el resultado de sumar estos dos números.
// let a = Number.parseFloat(prompt("Ingrese un numero: "));
// let b = Number.parseFloat(prompt("Ingrese otro numero: "));
// document.write("El resultado de sumar los numeros es: ", a, "+", b, "=", a + b);

// 6. Escribe un programa que pida dos números y escriba en la pantalla cual es el
// mayor
// let a = Number.parseFloat(prompt("Ingrese un numero: "));
// let b = Number.parseFloat(prompt("Ingrese otro numero: "));
// if (a > b){
//     document.write(a + " Es mayor que " + b);
// }else{
//     document.write(b + " Es mayor que " + a);
// }

// 7. Escribe un programa que pida 3 números y escriba en la pantalla el mayor de
// los tres.
// let a = Number.parseFloat(prompt("Ingrese un numero: "));
// let b = Number.parseFloat(prompt("Ingrese otro numero: "));
// let c = Number.parseFloat(prompt("Ingrese otro numero: "));
// if (a > b && a > c){
//     document.write(a+ " Es mayor que " +b+ " y " +c);
// }else if (b > a && b > c){
//     document.write(b+ " Es mayor que " +a+ " y " +c);
// }else if (c > b && c > a){
//     document.write(c+ " Es mayor que " +a+ " y " +b);
// }else{
//     document.write("No hay numero mayor");
// }

// 8. Escribe un programa que pida un número y diga si es divisible por 2
// let numero = Number.parseFloat(prompt("Ingrese un numero: "));
// if (numero % 2 === 0){
//     document.write("El numero ", numero, " es divisible por 2");
// }else{
//     document.write("El numero ", numero, " no es divisible por 2");
// }

// 9. Escribe un programa que pida una frase y escriba cuantas veces aparece la
//letra a
// let frase = prompt("Escribe una frase: ");
// let nFrase = frase.length;
// let cont = 0;
// let i = 0;
// for (i = 0; i < nFrase; i++) {
//   if (frase.substr(i, 1) === "a") {
//     cont = cont + 1;
//   }
// }

// document.write(
//   "El total de veces que aparece la letra 'a' en la frase " +
//     "'" +
//     frase +
//     "' " +
//     "es de: " +
//     cont
// );

// 10. Escribe un programa que pida una frase y escriba las vocales que aparecen
// 11. Escribe un programa que pida una frase y escriba cuántas de las letras que
// tiene son vocales
// EL PUNTO 10 y 11 LOS HICE JUNTOS

// let frase = prompt("Escribe una frase: ");
// let nFrase = frase.length;
// let cont = 0;
// let i = 0;
// for (i = 0; i < nFrase; i++) {
//   if (frase.substr(i, 1) === "a"  || frase.substr(i, 1) === "e" || frase.substr(i, 1) === "i" || frase.substr(i, 1) === "o" || frase.substr(i, 1) === "u") {
//     cont = cont + 1;
//     document.write(frase.substr(i, 1));
//   }
// }

// document.write("<br>")
// document.write(
//   "El total de veces que aparece una vocal en la frase " +
//     "'" +
//     frase +
//     "' " +
//     "es de: " +
//     cont
// );

// 12. Escribe un programa que pida una frase y escriba cuántas veces aparecen
// cada una de las vocales
// let frase = prompt("Escribe una frase: ");
// let nFrase = frase.length;
// let contA = 0;
// let contE = 0;
// let contI = 0;
// let contO = 0;
// let contU = 0;
// let i = 0;

// for (i = 0; i < nFrase; i++) {
//   if (frase.substr(i, 1) === "a") {
//     contA = contA + 1;
//   }else if(frase.substr(i, 1) === "e"){
//     contE = contE + 1;
//   }else if(frase.substr(i, 1) === "i"){
//     contI = contI + 1;
//   }else if(frase.substr(i, 1) === "o"){
//     contO = contO + 1;
//   }else if(frase.substr(i, 1) === "u"){
//     contU = contU + 1;
//   }
// }

// document.write(
//     frase,
//     "<br>Las veces que aparece la vocal A: ", contA,
//     "<br>Las veces que aparece la vocal E: ", contE,
//     "<br>Las veces que aparece la vocal I: ", contI,
//     "<br>Las veces que aparece la vocal O: ", contO,
//     "<br>Las veces que aparece la vocal U: ", contU,
// )

// 13. Escribe un programa que pida un número y nos diga si es divisible por 2, 3, 5 o
// 7 (sólo hay que comprobar si lo es por uno de los cuatro)
// let numero = Number.parseFloat(prompt("Ingrese un numero: "));
// if (
//   numero % 2 === 0 ||
//   numero % 3 === 0 ||
//   numero % 5 === 0 ||
//   numero % 7 === 0
// ) {
//     document.write("El numero ", numero, " es divisible por 2, 3, 5 o 7.");
// }else{
//     document.write("El numero ", numero, " no es divisible por 2, 3, 5 o 7.");
// }

// 14. Añadir al ejercicio anterior que nos diga por cual de los cuatro es divisible (hay
//     que decir todos por los que es divisible)
// let numero = Number.parseFloat(prompt("Ingrese un numero mayor a CERO: "));
// if (
//   numero % 2 === 0 &&
//   numero % 3 === 0 &&
//   numero % 5 === 0 &&
//   numero % 7 === 0
// ) {
//   document.write("El numero ", numero, " es divisible por 2, 3, 5 y 7.");
// } else if (numero % 2 === 0 && numero % 3 === 0 && numero % 5 === 0) {
//   document.write("El numero ", numero, " es divisible por 2, 3 y 5.");
// }else if (numero % 2 === 0 && numero % 5 === 0 && numero % 7 === 0){
//     document.write("El numero ", numero, " es divisible por 2, 5 y 7.");
// }else if (numero % 2 === 0 && numero % 3 === 0 && numero % 7 === 0){
//     document.write("El numero ", numero, " es divisible por 2, 3 y 7.");
// }else if (numero % 3 === 0 && numero % 5 === 0 && numero % 7 === 0){
//     document.write("El numero ", numero, " es divisible por 3, 5 y 7.");
// }else if (numero % 2 === 0 && numero % 3 === 0){
//     document.write("El numero ", numero, " es divisible por 2 y 3.");
// }else if (numero % 2 === 0 && numero % 5 === 0){
//     document.write("El numero ", numero, " es divisible por 2 y 5.");
// }else if (numero % 2 === 0 && numero % 7 === 0){
//     document.write("El numero ", numero, " es divisible por 2 y 7.");
// }else if (numero % 3 === 0 && numero % 5 === 0){
//     document.write("El numero ", numero, " es divisible por 3 y 5.");
// }else if (numero % 3 === 0 && numero % 7 === 0){
//     document.write("El numero ", numero, " es divisible por 3 y 7.");
// }else if (numero % 5 === 0 && numero % 7 === 0){
//     document.write("El numero ", numero, " es divisible por 5 y 7.");
// }else if (numero % 2 === 0){
//     document.write("El numero ", numero, " es divisible por 2.");
// }else if (numero % 3 === 0){
//     document.write("El numero ", numero, " es divisible por 3.");
// }else if (numero % 5 === 0){
//     document.write("El numero ", numero, " es divisible por 5.");
// }else if (numero % 7 === 0){
//     document.write("El numero ", numero, " es divisible por 7.");
// }else{
//     document.write("No es divisible por 2, 3, 5 y 7");
// }

// 15. Escribir un programa que escriba en pantalla los divisores de un número dado
// let numero = Number.parseFloat(prompt("Ingrese un numero mayor a CERO: "));
// for(var i = 0; i <= numero; i++){
//     if(numero % i === 0){
//         document.write("El numero ", i, " es Divisor del numero ", numero);
//         document.write("<br>");
//     }
// }

// 16. Escribir un programa que escriba en pantalla los divisores comunes de dos
// números dados
// let numeroA = Number.parseFloat(prompt("Ingrese un numero mayor a CERO: "));
// let numeroB = Number.parseFloat(prompt("Ingrese otro numero mayor a CERO: "));
// let menor = 0;

// if (numeroA < numeroB) {
//   menor = numeroA;
// } else {
//   menor = numeroB;
// }

// for (var i = 0; i <= menor; i++) {
//   if (numeroA % i === 0 && numeroB % i === 0) {
//     document.write(
//       "El numero ",
//       i,
//       " es Divisor de los numeros ",
//       numeroA,
//       " y ",
//       numeroB
//     );
//     document.write("<br>");
//   }
// }

// 17. Escribir un programa que nos diga si un número dado es primo (no es divisible
//     por ninguno otro número que no sea él mismo o la unidad)
// var numero = Number.parseFloat(prompt("Ingresa un número: "));
// if (numero === 1 || numero === 2 || numero === 3) {
//   document.write("El número ", numero, " es primo");
// } else {
//   for (var i = 2; i <= numero / 2; i++) {
//     var num = numero / 2;
//     if (num % i !== 0) {
//       //primer = false;
//       document.write("El número ", numero, " es primo");
//     } else {
//       document.write("El número ", numero, " no es primo");
//     }
//   }
// }

// 18. Pide la edad y si es mayor de 18 años indica que ya puede conducir
// let edad = Number.parseInt(prompt("Ingrese su edad: "));
// if (edad > 18) {
//   document.write("Ya puedes conducir");
// } else {
//   document.write("No puedes conducir");
// }

// 19. Pide una nota (número). Muestra la calificación según la nota:
// ● 0-3: Muy deficiente
// ● 3-5: Insuficiente
// ● 5-6: Suficiente
// ● 6-7: Bien
// ● 7-9: Notable
// ● 9-10: Sobresaliente

// let nota = Number.parseFloat(prompt("Ingrese la nota: "));
// if (nota >= 0 && nota <= 10) {
//   if (nota >= 0 && nota <= 3) {
//     document.write("La nota es: ", nota, " (Muy deficiente)");
//   } else if (nota >= 3 && nota <= 5) {
//     document.write("La nota es: ", nota, " (Insuficiente)");
//   } else if (nota >= 5 && nota <= 6) {
//     document.write("La nota es: ", nota, " (Suficiente)");
//   } else if (nota >= 6 && nota <= 7) {
//     document.write("La nota es: ", nota, " (Bien)");
//   } else if (nota >= 7 && nota <= 9) {
//     document.write("La nota es: ", nota, " (Notable)");
//   } else {
//     document.write("La nota es: ", nota, " (Sobresaliente)");
//   }
// } else {
//   alert("Ingrese una nota entre 0 y 10");
// }
