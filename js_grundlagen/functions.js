


logcalculatePrice(50, 500);
// es wird von links nach rechts gelesen 50 wird zu discount und 500 zu price

logcalculatePrice(50, 300);
                //50 = discount , 300 = price



function logcalculatePrice(discount, price) {
    console.log((price - discount) * 1,19);
    
}

//console.log( logcalculatePrice(50, 300));

function logcalculatePrice(discount, price) {
    let value = (price - discount - discount) * 1.19;
    return value
}

// // Übungsaufgaben 

// console.log(fullName("Max","Mustermann"))
 

// function fullName(vorname, nachname) {
//     return vorname +" "+ nachname
// }


// console.log(capitalizeLetters('bAnanE'));


// function capitalizeLetters(obst) {
//     return obst.toUpperCase() // dies ist eine function deswegen klammer hinter return obst.toUpperCase()
// }



// console.log(countCharacters("banana"));

// function countCharacters(banana) {
//     return banana.length  //dies ist eine eigenschaft deswegen keine klammer hinter return banana.length 
    
// }


// console.log(formatToCurrency(0.5));

// function formatToCurrency(preis) {
//     let value = preis;
//     return value.toFixed(2) +" €"
// }

 