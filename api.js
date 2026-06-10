/*  Creare un file .json che rappresenti un array di prodotti. Ciascun prodotto dovrà avere un nome, una categoria ed un prezzo. Creare delle funzioni async-await che permettano di prendere i dati contenuti nel .json e mostrare delle card sulla landing page con tutti i dettagli del prodotto. Implementare le seguenti features:
Utilizzare i moduli per le funzioni asincrone
Aggiungere un loader che scompare dopo qualche secondo
EXTRA:
Fare in modo che le card dei prodotti appaiano solo dopo il click su un bottone.    */

export async function getProducts() {
  const response = await fetch("./products.json");
  const products = await response.json();
  return products;
}
