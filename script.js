fetch("dati.json")
  .then((risposta) => risposta.json())
  .then((dati) => {
    document.getElementById("titolo").textContent = dati.titolo;
    document.getElementById("messaggio").textContent = dati.messaggio;
  })
  .catch((errore) => console.error("Errore nel caricamento JSON:", errore));
