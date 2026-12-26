// Traccia 03 · Lo scritto vale doppio
// La consegna è nel README, alla voce "03 · Lo scritto vale doppio".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama? calcolaMediaPonderata
  Di quali dati ha bisogno? 2 voti, scritto e orale
  Deve restituire qualcosa? si la media dei voti
  Di che tipo? numero

  STEPS
  1 - definisco nome, parametri, corpo e return
  2 -definisco come sono composti i voti
  3 -stampo il risultato con le prove
*/

// # La funzione
function calcolaMediaPonderata(scritto, orale) {
  return (scritto * 2 + orale) / 3;
}

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"
console.log("Media: " + calcolaMediaPonderata(6, 9).toFixed(1));
console.log("Media: " + calcolaMediaPonderata(9, 6).toFixed(1));
console.log("Media: " + calcolaMediaPonderata(8, 6).toFixed(1));
console.log("Media: " + calcolaMediaPonderata(5, 8).toFixed(1));
console.log("Media: " + calcolaMediaPonderata(10, 10).toFixed(1));

