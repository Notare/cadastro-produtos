const products = [];

const registerSection = document.querySelector("#register");
const listSection = document.querySelector("#list");
const form = document.querySelector("#product-form");
const productList = document.querySelector("#product-list");
const newProductBtn = document.querySelector("#new-product");

listSection.style.display = "none";

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.querySelector("#name").value;
  const description = document.querySelector("#description").value;
  const price = Number(document.querySelector("#price").value);
  const available = document.querySelector("#available").value === "true";

  const product = {
    name,
    description,
    price,
    available,
  };

  products.push(product);

  renderProducts();
  registerSection.style.display = "none";
  listSection.style.display = "block";
});

function renderProducts() {
  productList.innerHTML = "";

  products.sort((a, b) => a.price - b.price);

  products.forEach((product) => {
    const row = document.createElement("tr");
    const nameCell = document.createElement("td");
    const priceCell = document.createElement("td");

    nameCell.textContent = product.name;
    priceCell.textContent = product.price;

    row.appendChild(nameCell);
    row.appendChild(priceCell);

    productList.appendChild(row);
  });
}

newProductBtn.addEventListener("click", () => {
  listSection.style.display = "none";
  registerSection.style.display = "block";
});
