var shopCategoriesAPI = "http://localhost:3000/productcategories";

function startShopCategories() {
  getShopCategories(renderShopCategories);
}
startShopCategories();

function getShopCategories(callback) {
  fetch(shopCategoriesAPI)
    .then(function (reponse) {
      return reponse.json();
    })
    .then(callback);
}

function renderShopCategories(categories) {
  var shopcategories_slide1 = document.querySelector(".shopcategories-slide1");

  var html = categories.map(function (categori) {
    return `
         <div class="shopcategories-slide2">
           <a href="shop.html?product_id=${categori.id}">
            <img src="img/product/${categori.image}" alt="">
            <p>${categori.name}</p>
            </a>
        </div>
        `;
  });

  shopcategories_slide1.innerHTML = html.join("");
}
