
//Boolean 
//Operatoren

let myCondition = true; //mit ! vor true wierd es zu false (not operator "!") ! dreht es um 

myCondition = !myCondition; // ergibt false


myCondition = false || false; // or operator (oder)


myCondition = false && false; // and operator    (und)




// ÜBUNGEN

//console.log(true && false); //false

//console.log(true || false); //true     

//console.log(false && true); // fales

//console.log(true && (false || true)); //true

//console.log((true && false) || true); //true

//console.log(!(true && false)); // true

//console.log(!(false || true)); //false

//console.log(!(true && (false || true))); //false

//console.log((true && !(false || true)) || (false && (true || false))); //false

//console.log((true || !(false && true)) && (!(true || false) || (false && true)));//false



myCondition = 45 == "45";  //== testet ob exakt gleich, ohne type

myCondition = 45 === 45; //== testet ob exakt gleich, mit type ->true
myCondition = 45 === "45"; //== testet ob exakt gleich, mit type ->false

myCondition = 45 > 123; // false, Grösser als
myCondition = 45 < 123; // true 

myCondition = 45 <= 123; // true
myCondition = 45 >= 123; // false, Grösser gleich als

myCondition = 45 != "47";  //== testet ob nicht exakt gleich, ohne type

myCondition = 45 !== 45; //== testet ob nicht exakt gleich, mit type ->false
myCondition = 45 !== "47"; //== testet ob nicht exakt gleich, mit type ->true


//ÜBUNGEN

//console.log(5 <= 10);   //-> true

//console.log(15 == 15);   //-> true

//console.log(20 > 10);   //-> true

//console.log((7 <= 7) == (5 < 10));   //->true

//console.log((10 > 5) == (3 < 2));   //->false

//console.log((12 >= 8) && (8 < 9));   //->true

//console.log((3 == 3) || (10 > 20));   //->true

//console.log((6 != 6) || (15 <= 20));   //-> true

//console.log((7 < 5) == !(10 >= 10));   //->true

// console.log((4 >= 4) && (8 < 15) && (3 == 3));   //-> true



let myIfCondition = false;
// 
if (myIfCondition) {
    console.log("Hallo World if teil");
} else if (!myIfCondition) {
    //console.log("Hallo World if else teil");
} else {
    //console.log("Hallo World else teil");

}

//ÜBUNGEN

// Aufgabe 1:a
// if (5 <= 10) {
    // console.log("a");
// }

// // Aufgabe 2:b
// if (15 == 15) {
    // console.log("b");
// }

// // Aufgabe 3:c
// if (20 > 10) {
    // console.log("c");
// }

// // Aufgabe 4:a
// if (7 <= 7) {
    // console.log("a");
// } else {
    // console.log("b");
//  }

// // Aufgabe 5:a
// if (10 > 5) {
//     console.log("a");
// } else if (3 < 2) {
//     console.log("b");
// } else {
//     console.log("c");
// }

// // Aufgabe 6:a
// if (12 >= 8 && 8 < 9) {
//     console.log("a");
// } else {
//     console.log("b");
// }

// // Aufgabe 7:a
// if (3 == 3) {
//     console.log("a");
// } else if (10 > 20) {
//     console.log("b");
// } else {
//     console.log("c");
// }


// // // Aufgabe 8:b
// if (6 != 6) {
//     console.log("a");
// } else if (15 <= 20) {
//     console.log("b");
// } else {
//     console.log("c");
// } 

// // Aufgabe 9:c
// if (7 < 5) {
//     console.log("a");
// } else if (!(10 >= 10)) {
//     console.log("b");
// } else {
//     console.log("c");
// }

// // Aufgabe 10:a
// if (4 >= 4 && 8 < 15 && 3 == 3) {
//     console.log("a");
// } else {
//     console.log("b");
// }

// //console.log(myCondition);