var productsAPI = "http://localhost:3000/products";

const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get("id");

function start() {
  getProductAPI(renderProducts);
}

start();

function getProductAPI(callback) {
  fetch(productsAPI)
    .then(function (reponse) {
      return reponse.json();
    })
    .then(callback);
}

function renderProducts(products) {
  // Lọc theo id
  const filterList = products.filter((product) => product.id == productId);
  if (filterList.length > 0) {
    const mainProduct = filterList[0]; // ✅ sản phẩm chính
    renderMain(mainProduct); // ✅ lấy phần tử đầu tiên
    // ✅ Lọc sản phẩm tương tự cùng product_id, khác id
    const similarProducts = products.filter(
      (item) =>
        item.product_id == mainProduct.product_id && item.id != mainProduct.id
    );
    renderSimilar(similarProducts);
  } else {
    document.getElementById("shopDatail-slide1").innerHTML =
      "<p>Không tìm thấy sản phẩm!</p>";
  }
}

function renderMain(item) {
  var shopDatail_slide1 = document.querySelector(".shopDatail-slide1");
  shopDatail_slide1.innerHTML = `
      <div class="shopDatail-slide2"><img src="img/product/${item.image}" alt=""></div>
    <div class="shopDatail-slide3">
      <div class="shopDatail-slide4">
        <h2>${item.name}</h2>
        <p>$${item.price}</p>
      </div>
      <div class="shopDatail-slide5">
        <p>${item.detail}</p>
      </div>
      <div class="shopDatail-slide6">
        <p>Choose Quantity:</p>
        <input id="shopQuantity" type="number" min="1" value="1">
      </div>
      <div class="shopDatail-slide6">
        <button onclick="them(${item.id},'${item.name}','${item.image}',${item.price})">Add to cart</button>
        <button>Add to wishlist</button>
      </div>
      <div class="shopDatail-slide7">
        <p>Share with Friends</p>
        <a href=""><img src="img/icon/Iconblack1.png" alt=""></a>
        <a href=""><img src="img/icon/Iconblack2.png" alt=""></a>
        <a href=""><img src="img/icon/Iconblack3.png" alt=""></a>
        <a href=""><img src="img/icon/Iconblack4.png" alt=""></a>
      </div>
    </div>
  `;
}

function renderSimilar(items) {
  var shopDatail_slide10 = document.querySelector(".shopDatail-slide10");
  shopDatail_slide10.innerHTML = items
    .map(
      (item) => `
   <div class="shopDatail-slide11">
       <a href="shopDetail.html?id=${item.id}">
          <img src="img/product/${item.image}" alt="">        
        </a>  
          <p>${item.name}</p>
            <p>${item.price}</p>        
           <a class="shopDatail-slide14">
            <img src="img/icon/shoppingcart.png" alt="">
           </a>         
        </div>
   `
    )
    .join("");
}
