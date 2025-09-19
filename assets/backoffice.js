const form = document.getElementById("product-form");
const submitBtn = document.getElementById("submit-btn");
const deleteBtn = document.getElementById("delete-btn");

const apiBase = "https://striveschool-api.herokuapp.com/api/product/";
const token =
  "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OGNkMDk0YTZmMzAyMjAwMTUxMDgwYmIiLCJpYXQiOjE3NTgyNjc3MjIsImV4cCI6MTc1OTQ3NzMyMn0.8ooVr4hSPCvVs9FoALLbswIatqXHN1asoXbY2GMITSs";

// Vediamo se c'è ID
const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get("id");

// Se c'è ID, siamo in modalità modifica
if (productId) {
  submitBtn.textContent = "Modifica Prodotto";
  deleteBtn.classList.remove("d-none");

  // Precompila i campi con i dati esistenti
  fetch(apiBase + productId, {
    headers: { Authorization: token },
  })
    .then((res) => res.json())
    .then((data) => {
      document.getElementById("name").value = data.name;
      document.getElementById("description").value = data.description;
      document.getElementById("brand").value = data.brand;
      document.getElementById("img").value = data.imageUrl;
      document.getElementById("price").value = data.price;
    })
    .catch((err) => console.error(err));
}
function validateForm() {
  const name = document.getElementById("name").value;
  const description = document.getElementById("description").value;
  const brand = document.getElementById("brand").value;
  const imageUrl = document.getElementById("img").value;
  const price = Number(document.getElementById("price").value);

  if (!name || !description || !brand || !imageUrl || price <= 0) {
    //il prezzo deve sempre essere positivo
    return false;
  }
  return true;
}

// Submit form (POST o PUT)
form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validateForm()) {
    alert("Compila correttamente tutti i campi (prezzo > 0).");
    return;
  }

  const payload = {
    name: document.getElementById("name").value,
    description: document.getElementById("description").value,
    brand: document.getElementById("brand").value,
    imageUrl: document.getElementById("img").value,
    price: Number(document.getElementById("price").value),
  };

  const method = productId ? "PUT" : "POST";
  const urlApi = productId ? apiBase + productId : apiBase;

  fetch(urlApi, {
    method: method,
    headers: {
      Authorization: token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  })
    .then((res) => {
      if (!res.ok) throw new Error("Errore nella richiesta");
      return res.json();
    })
    .then((data) => {
      alert(productId ? "Prodotto modificato!" : "Prodotto aggiunto!");
      if (!productId) form.reset();
      window.location.href = "index.html";
    })
    .catch((err) => console.error(err));
});

// DELETE
deleteBtn.addEventListener("click", () => {
  if (confirm("Sei sicuro di voler eliminare questo prodotto?")) {
    fetch(apiBase + productId, {
      method: "DELETE",
      headers: { Authorization: token },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Errore nella cancellazione");
        alert("Prodotto eliminato!");
        window.location.href = "index.html"; // torna in homepage
      })
      .catch((err) => console.error(err));
  }
});
