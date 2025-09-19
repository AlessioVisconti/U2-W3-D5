const container = document.getElementById("contenitore-Prodotti");
const apiBase = "https://striveschool-api.herokuapp.com/api/product/";
const token =
  "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OGNkMDk0YTZmMzAyMjAwMTUxMDgwYmIiLCJpYXQiOjE3NTgyNjc3MjIsImV4cCI6MTc1OTQ3NzMyMn0.8ooVr4hSPCvVs9FoALLbswIatqXHN1asoXbY2GMITSs";

fetch(apiBase, {
  headers: { Authorization: token },
})
  .then((res) => res.json())
  .then((data) => {
    console.log("Oggetti salvati:", data);

    data.forEach((product) => {
      // Esperimento con `
      const card = document.createElement("div");
      card.className = "col-md-4 mb-4";
      card.innerHTML = `
        <div class="card h-100">
          <img src="${product.imageUrl}" class="card-img-top product-img" alt="${product.name}">
          <div class="card-body">
            <h5 class="card-title">${product.name}</h5>
            <p class="card-text">${product.description}</p>
            <p class="card-text"><strong>Brand:</strong> ${product.brand}</p>
            <p class="card-text"><strong>Prezzo:</strong> €${product.price}</p>
          </div>
          <div class="card-footer d-flex justify-content-between">
            <a href="dettaglio.html?id=${product._id}" class="btn btn-primary">Scopri di più</a>
            <a href="backoffice.html?id=${product._id}" class="btn btn-warning">Modifica</a>
          </div>
        </div>
      `;
      container.appendChild(card);
    });
  })
  .catch((err) => console.error("Errore:", err));
