// Traccia 06 · La durata del film
// La consegna è nel README, alla voce "06 · La durata del film".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama? formattaDurata
  Di quali dati ha bisogno? dei minuti totlai
  Deve restituire qualcosa?  minuti in stringa 
  Di che tipo? string

  STEPS
  1 -faccio la funzione formattaDurata
  2 - stabilisco c on una costante i minuti calcolando ore e resto
  3 - stampo con le varie prove
*/

// # La funzione
function formattaDurata(minuti) {
  const ore = Math.floor(minuti / 60);
  const minutiRestanti = minuti % 60;
  if (ore === 0) {
    return `${minutiRestanti} minuti`;
  }
  if (minutiRestanti === 0) {
    if (ore === 1) {
      return "1 ora";
    }
    return `${ore} ore`;
  }
  if (ore === 1) {
    return `1 ora e ${minutiRestanti} minuti`;
  }
  return `${ore} ore e ${minutiRestanti} minuti`;
}


// # Le prove: una riga di console.log per ogni caso di "Come verifichi"
console.log(formattaDurata(148));
console.log(formattaDurata(95));
console.log(formattaDurata(120));
console.log(formattaDurata(60));
console.log(formattaDurata(45));
console.log(formattaDurata(0));


