// Traccia 02 · Il cambio in aeroporto
// La consegna è nel README, alla voce "02 · Il cambio in aeroporto".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama? calcolaDollariRicevuti
  Di quali dati ha bisogno? del tasso interesse della commisione 
  Deve restituire qualcosa? il risultato del cambio , tasso piu interesse
  Di che tipo? number

  STEPS
  1 - mi creo il la funzione del calcolo
  2 -mi controllo se ho abbastanza denaro per pagare la coomissione 
  3 - prima tolgo la commissione poi converto 
*/

// # La funzione
function calcolaDollariRicevuti(euro, tasso, commissione) {
  if (euro <= commissione) {
    return 0;
  }

  const euroRimasti = euro - commissione;
  const dollari = euroRimasti * tasso;
  return dollari;
}

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

const prova1 = calcolaDollariRicevuti(100, 1.08, 5);
const prova2 = calcolaDollariRicevuti(250, 1.08, 5);
const prova3 = calcolaDollariRicevuti(100, 1.12, 0);
const prova4 = calcolaDollariRicevuti(3, 1.08, 5);
const prova5 = calcolaDollariRicevuti(100, 5, 1.08);
console.log(`100 € diventano ${prova1.toFixed(2)}$`);
console.log(`250 € diventano ${prova2.toFixed(2)}$`);
console.log(`100 € diventano ${prova3.toFixed(2)}$`);
console.log(`3 € diventano ${prova4.toFixed(2)}$`);
console.log(`100 € diventano ${prova5.toFixed(2)}$`);