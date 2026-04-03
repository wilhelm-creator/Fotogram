let titel = document.getElementById("website_titel");

// console.log(titel.innerHTML);

// titel.innerHTML = "neuer titel";

//Texte in html ändern mit ↓
// document.getElementById("test_div").innerHTML = "Text";         //wird als html ausgegeben
// document.getElementById("button").innerHTML = "<button>Klich mich</button>";  
//document.getElementById("test_div").innerHTML = "<p>test</p>";//wird als html ausgegeben 
//document.getElementById("test_div").innerText = "<p>test</p>";//wird als text ausgegeben 

//document.getElementById("test_div").innerHTML = "<p>test</p> <script></script>";
// bei innerHTML wird das script ins HTML eingefügt 

// ↓ Mit .classList kann ich zb das styling von meinem Html Verändern 
// document.getElementById("test_div").classList.add("green_bg") // so greife ich über das dom auf ein id zu und über add füge ich sie ins html ein 
// document.getElementById("test_div").classList.remove("green_bg") //über remove entferne ich es wenn es im html geschriebenm ist 
// document.getElementById("test_div").classList.toggle("green_bg") // über toggle entverne ich es wenn es im html ist aber füge es ein wenn es imm css ist  wie ein schalter der an und aus geht 

//Mit .setAttribute kann man attribute in html ändern ↓
// document.getElementById("test_input").setAttribute("value", 123)
// document.getElementById("test_input").setAttribute("type", "text")
// document.getElementById("test_input").setAttribute("value", "fkmdrüopjg")

// So könnte man auch direkt auf das atribut zugreifen 
// aber es empielt sich mit setAttribute zu arbeiten ↓
// document.getElementById("test_input").value = 12345
// console.log(document.getElementById("test_input").value = 789456);


// //Aufgabe 03 1
// document.getElementById("Aufgabe1").innerHTML = "<button>Klick mich</button>";

//Aufgabe 06 1 und 2 dom_manupulation
// document.getElementById("p_tag").setAttribute("title", "das ist ein P-tag");

//Aufgabe 06 3 dom_manupulation
// document.getElementById("uebung").setAttribute("class", "green_bg");

//Aufgabe 06 4 dom_manupulation
//document.getElementById("uebung").setAttribute("class", "green_bg");
//document.getElementById("uebung").classList.add("blue_bg","green_bg")
// .setAttribute Überschreibt den gesamten Inhalt des class-Attributs mit dem neuen Wert.
//.classList.add Fügt neue Klassen hinzu, ohne bestehende zu löschen.
//Unterstützt auch .remove(), .toggle(), .contains(), usw.


// function toggleDNone(id){
//     document.getElementById(id).classList.toggle("d_none");
// }
// function onloadtest(id){
//     document.getElementById(id).classList.add("green_bg");
// }
// function Aufgabe_09_01(id) {
    // document.getElementById(id).classList.add("Lass uns Programmieren");
