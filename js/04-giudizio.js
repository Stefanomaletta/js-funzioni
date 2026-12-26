// Traccia 04 · Dal voto al giudizio
// La consegna è nel README, alla voce "04 · Dal voto al giudizio".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama? Trova giudizio
  Di quali dati ha bisogno? di un voto
  Deve restituire qualcosa? si
  Di che tipo? stringa

  STEPS
  1 -mi definisco il voto con if se valdio 
  2 -con la funzione restituisco in stringa i vari voti
  3 - restituisco la stringa del giudizio corrispondente alla facia trovata
*/

// # La funzione
function trovaGiudizio(voto) {
  if (voto < 1 || voto > 10) {
    return "Voto non valido";
  } else if (voto < 5) {
    return "Gravemente insufficiente";
  } else if (voto < 6) {
    return "Insufficiente";
  } else if (voto < 7) {
    return "Sufficiente";
  } else if (voto < 8) {
    return "Buono";
  } else {
    return "Ottimo";
  }
}
// Test media
function calcolaMediaPonderata(scritto, orale) {
  return (scritto * 2 + orale) / 3;
}



// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

console.log(trovaGiudizio(3));
console.log(trovaGiudizio(5));
console.log(trovaGiudizio(5.5));
console.log(trovaGiudizio(6));
console.log(trovaGiudizio(7.5));
console.log(trovaGiudizio(8));
console.log(trovaGiudizio(10));
console.log(trovaGiudizio(0));
console.log(trovaGiudizio(11));

console.log(trovaGiudizio(calcolaMediaPonderata(6, 9)));