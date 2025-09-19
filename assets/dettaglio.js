const container = document.getElementById("product-detail");
const apiBase = "https://striveschool-api.herokuapp.com/api/product/";
const token =
  "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OGNkMDk0YTZmMzAyMjAwMTUxMDgwYmIiLCJpYXQiOjE3NTgyNjc3MjIsImV4cCI6MTc1OTQ3NzMyMn0.8ooVr4hSPCvVs9FoALLbswIatqXHN1asoXbY2GMITSs";

const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get("id");

if (!productId) {
  alert("Prodotto non trovato!");
  window.location.href = "index.html"; // torna in homepage se non c'è ID
} else {
  // Fetch(oovero uqando chiediamo qualcosa(in questo caso almeno)) del prodotto
  fetch(apiBase + productId, {
    headers: { Authorization: token },
  })
    .then((res) => {
      if (!res.ok) throw new Error("Prodotto non trovato");
      return res.json();
    })
    .then((product) => {
      container.innerHTML = `
      <div class="col-12 col-md-6">
        <img src="${product.imageUrl}" class="img-fluid" alt="${product.name}">
      </div>
      <div class="col-12 col-md-6 text-white bg-pokemonTappeto">
        <h2>${product.name}</h2>
        <p>${product.description}</p>
        <p><strong>Brand:</strong> ${product.brand}</p>
        <p><strong>Prezzo:</strong> €${product.price}</p>
        <button class="btn btn-warning">Aggiungi al Carrello</button>
        <a href="index.html" class="btn btn-warning">Torna indietro</a>
      </div>
    `;
    })
    .catch((err) => {
      console.error(err);
      alert("Errore nel caricamento del prodotto!");
      window.location.href = "index.html";
    });
}
