import { getProducts } from "./api.js";

const button = document.querySelector("#openCardsBtn");
const loader = document.querySelector("#loader");
const cardsContainer = document.querySelector("#cards");

button.addEventListener("click", async () => {

    // mostra loader 
    loader.style.display = "block";

    const products = await getProducts();
    cardsContainer.innerHTML = "";

    products.forEach(product => {
        const card = document.createElement("div");
        card.classList.add("card");

        const title = document.createElement("h2");
        title.textContent = product.name;
        card.appendChild(title);

        const category = document.createElement("p");
        category.textContent = `Categoria: ${product.category}`;
        card.appendChild(category);

        const price = document.createElement("p");
        price.textContent = `Prezzo: €${product.price}`;
        card.appendChild(price);

        cardsContainer.appendChild(card);
    });

    // nascondi loader dopo 2 secondi
    setTimeout(() => {
        loader.style.display = "none";
    }, 2000);

});