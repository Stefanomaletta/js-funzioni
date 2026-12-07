// Traccia 01 · Lo stato della spedizione
// La consegna è nel README, alla voce "01 · Lo stato della spedizione".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama? trovaStatoSpedizione
  Di quali dati ha bisogno? di un codice di spedizione per controllare lo stato
  Deve restituire qualcosa? in elaborazione ,spedito,consegnato sconosciuto.
  Di che tipo? string

  STEPS
  1 -mi prendo il codice della spedizione
  2 - mi creo una funzione che mi restituisca lo stato
  3 -con un return mi trovo il risultato
*/

// # La funzione
function trovaStatoSpedizione(codice) {
  if (codice === 1) {
    return 'In elaborazione';
  }
  else if (codice === 2) {
    return 'Spedito';
  } else if (codice === 3) {
    return 'Consegnato'
  } else {
    return 'Stato sconosciuto';
  }
}
// # Le prove: una riga di console.log per ogni caso di "Come verifichi"
console.log(trovaStatoSpedizione(1));
console.log(trovaStatoSpedizione(2));
console.log(trovaStatoSpedizione(3));
console.log(trovaStatoSpedizione(4));
console.log(trovaStatoSpedizione(0));
console.log(trovaStatoSpedizione("2"));

