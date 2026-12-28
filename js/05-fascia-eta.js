// Traccia 05 · La fascia d'età
// La consegna è nel README, alla voce "05 · La fascia d'età".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama? trovaFasciaEta
  Di quali dati ha bisogno? di un eta
  Deve restituire qualcosa? si (Minorenne, Giovane Adulto, Adulto, Anziano, eta non valida)
  Di che tipo? stringa

  STEPS
  1 -mi faccio una funzione trovaFaciaEta
  2 -con if mi creo le fasce e resttuisco le varie stringhe
  3 - faccio i test con console log
*/

// # La funzione
function trovaFasciaEta(eta) {
  if (eta < 0) {
    return "Età non valida";
  } else if (eta < 18) {
    return "Minorenne";
  } else if (eta <= 35) {
    return "Giovane Adulto"
  } else if (eta <= 60) {
    return "Adulto";
  }
  return "Senior"
}
// # Le prove: una riga di console.log per ogni caso di "Come verifichi"
console.log(trovaFasciaEta(0));
console.log(trovaFasciaEta(17));
console.log(trovaFasciaEta(18));
console.log(trovaFasciaEta(35));
console.log(trovaFasciaEta(36));
console.log(trovaFasciaEta(60));
console.log(trovaFasciaEta(61));
console.log(trovaFasciaEta(-3));