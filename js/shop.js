// Lọc theo giá của sản phẩm
const minRange = document.getElementById("min");
const maxRange = document.getElementById("max");
const minVal = document.getElementById("min-val");
const maxVal = document.getElementById("max-val");
const range = document.querySelector(".range");
const btnApply = document.querySelector(".btn-apply");
let allShops = []; // lưu toàn bộ sản phẩm để lọc

function updateRange() {
  let min = parseInt(minRange.value);
  let max = parseInt(maxRange.value);
  if (min > max - 10) {
    minRange.value = max - 10;
    min = max - 10;
  }
  if (max < min + 10) {
    maxRange.value = min + 10;
    max = min + 10;
  }
  minVal.textContent = `$${min}`;
  maxVal.textContent = `$${max}`;
  range.style.left = (min / 200) * 100 + "%";
  range.style.width = ((max - min) / 200) * 100 + "%";
}

minRange.addEventListener("input", updateRange);
maxRange.addEventListener("input", updateRange);
updateRange();

btnApply.addEventListener("click", function () {
  let min = parseInt(minRange.value);
  let max = parseInt(maxRange.value);
  const filtered = allShops.filter(
    (item) => item.price >= min && item.price <= max
  );
  renderPage(1, filtered);
});
// Lọc theo tên của sản phẩm.
const search = document.getElementById("search");
const search_a = document.getElementById("search-a");
search_a.addEventListener("click", function (e) {
  e.preventDefault(); // chặn reload trang của thẻ <a>

  let searchValue = search.value.toLowerCase().trim();
  const results = allShops.filter((item) =>
    item.name.toLowerCase().includes(searchValue)
  );
  if (results.length > 0) {
    renderPage(1, results); // hiển thị lại danh sách
  } else {
    document.querySelector(".shop-slide17").innerHTML =
      "<p>Không tìm thấy sản phẩm nào.</p>";
  }
});
// sort prices low to high
const sortSelect = document.getElementById("sort");
sortSelect.addEventListener("change", function (e) {
  let value = this.value;
  if (value === "price-asc") {
    const sorted = allShops.slice().sort((a, b) => a.price - b.price);
    renderPage(1, sorted);
  } else if (value === "price-desc") {
    const sorted = allShops.slice().sort((a, b) => b.price - a.price);
    renderPage(1, sorted);
  } else {
    renderMainshop(allShops);
  }
});
// Phân trang
let currentData = []; // dữ liệu sau khi filter/search/sort
let currentPage = 1;
const itemsPerPage = 6; // số sản phẩm mỗi trang
function renderPage(page, data) {
  currentPage = page;
  const start = (page - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const pageItems = data.slice(start, end);
  renderMainshop(pageItems);
  renderPagination(data.length, itemsPerPage, currentPage, data);
}
function renderPagination(totalItems, itemsPerPage, currentPage, data) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const pagination = document.querySelector(".shop-slide19");

  pagination.innerHTML = "";

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.textContent = i;
    btn.classList.add("page-btn");
    if (i === currentPage) btn.classList.add("active");

    btn.addEventListener("click", () => renderPage(i, data));
    pagination.appendChild(btn);
  }
}
//Hiển thị tất cả sản phẩm và lọc theo từng loại
var shopAPI = "http://localhost:3000/products";
var shopCategoriesAPI = "http://localhost:3000/productcategories";
const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get("product_id");
// Đổ dữ liệu shop
function startsshop() {
  getshop((shops) => {
    allShops = shops;
    currentData = allShops; // mặc định hiển thị tất cả
    renderPage(1, currentData);
  });
  getShopCategories(renderShopCategories);
}
startsshop();

function getShopCategories(callback) {
  fetch(shopCategoriesAPI)
    .then(function (reponse) {
      return reponse.json();
    })
    .then(callback);
}
function getshop(callback) {
  fetch(shopAPI)
    .then(function (reponse) {
      return reponse.json();
    })
    .then(callback);
}
function rendershop(shops) {
  const filterShop = shops.filter(
    (item) => item.product_id == Number(productId)
  );
  if (filterShop.length > 0) {
    renderMainshop(filterShop); // Có id thì render theo filter
  } else {
    renderMainshop(shops); // Không có id thì render tất cả
  }
}
function renderMainshop(shops) {
  var shop_slide17 = document.querySelector(".shop-slide17");

  shop_slide17.innerHTML = shops
    .map(function (item) {
      return `
   <div class="shop-slide18">
          <a href="shopDetail.html?id=${item.id}">
                <img src="img/product/${item.image}" alt="">
          </a>
                <p>${item.name}</p>
                <p>$ ${item.price}</p>
                <a href="javascript:void(0)" onclick="them(${item.id},'${item.name}','${item.image}',${item.price}); return false;"><img src="img/icon/shoppingcart.png" alt=""></a>
                </div>`;
    })
    .join("");
}

function renderShopCategories(categories) {
  var shop_slide20 = document.querySelector(".shop-slide20");

  var html = categories.map(function (categori) {
    return `
    <div class="shop-slide12">
            <a href="shop.html?product_id=${categori.id}"><p>${categori.name}</p></a>
        </div>`;
  });

  shop_slide20.innerHTML = html.join("");
}
