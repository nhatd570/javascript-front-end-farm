var adminShopAPI = "http://localhost:3000/products";
var adminShopCategoriesAPI = "http://localhost:3000/productcategories";
function start() {
  getadminshop(renderAdminshop);
  getAdminShopCategories(renderAdminShopCategories);
  handleCreateShop();
}

start();
// get shop
function getadminshop(callback) {
  fetch(adminShopAPI)
    .then(function (reponse) {
      return reponse.json();
    })
    .then(callback);
}

// get shop Categories

function getAdminShopCategories(callback) {
  fetch(adminShopCategoriesAPI)
    .then(function (reponse) {
      return reponse.json();
    })
    .then(callback);
}

// create Shop Categories

function createShopSCAPI(data, callback) {
  var options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  };

  fetch(adminShopAPI, options)
    .then(function (reponse) {
      return reponse.json();
    })
    .then(callback);
}
// Delete Shop Categories

function deleteCourses(id) {
  var options = {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  };
  fetch(adminShopAPI + "/" + id, options)
    .then(function (reponse) {
      return reponse.json();
    })
    .then(function () {
      var coursesItem = document.querySelector(".courses-item-" + id);
      if (coursesItem) {
        coursesItem.remove();
      }
    });
}
// Uploat Shop Categories

function uploatShopCAPI(id, data, callback) {
  var options = {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  };

  fetch(adminShopAPI + "/" + id, options)
    .then(function (reponse) {
      return reponse.json("");
    })
    .then(callback);
}
function renderAdminShopCategories(categories) {
  var ListServicesCategories = document.querySelector(
    ".ListServicesCategories"
  );

  var html = categories.map(function (categori) {
    return `
     <option  value="${categori.id}">${categori.name}</option>
    `;
  });

  ListServicesCategories.innerHTML = html.join("");
}
function renderAdminshop(shops) {
  var admin_table = document.querySelector(".admin-table table tbody");

  var html = shops.map(function (shop) {
    return `
                <tr class="courses-item-${shop.id}">
                  <td>${shop.id}</td>
                  <td>${shop.name}</td>
                  <td><img src="img/product/${shop.image}" alt="" /></td>
                  <td>
                    <button onclick="handleUploatCourses(${shop.id},'${shop.name}','${shop.product_id}','${shop.price}','${shop.detail}','${shop.image}')">Uploat</button>
                    <button onclick="deleteCourses(${shop.id})">xóa</button>
                  </td>
                </tr>
    `;
  });
  admin_table.innerHTML = html.join("");
}

function handleUploatCourses(
  id,
  oldName,
  oldProduct_id,
  oldPrice,
  oldDetail,
  oldImage
) {
  // Get old Data
  document.getElementById("about_title").value = oldName;
  document.getElementById("about_price").value = oldPrice;
  document.getElementById("about_content").value = oldDetail;
  document.getElementById("sort").value = oldProduct_id;
  document.getElementById("about_img1").src = "img/product/" + oldImage;

  // save id + old data
  window.editingId = id;
  window.oldImage = oldImage;

  // Change the add button to uploatdata

  document.querySelector("#categories").textContent = "Cập Nhật";
}

// handle categories ( user Create + Update)
function handleCreateShop() {
  var create = document.getElementById("categories");

  create.onclick = function () {
    var name = document.getElementById("about_title").value.trim();
    var price = document.getElementById("about_price").value.trim();
    var detail = document.getElementById("about_content").value;
    var categories = document.getElementById("sort").value;
    var fileInput1 = document.getElementById("fileUpload1");
    var shop_img =
      fileInput1.files.length > 0
        ? fileInput1.files[0].name
        : window.oldImg || "";

    // ✅ Kiểm tra giá có phải là số hay không
    if (price === "" || isNaN(price)) {
      alert("Giá sản phẩm phải là một số hợp lệ!");
      return; // dừng lại, không cho thêm/cập nhật
    }

    // ✅ Kiểm tra tên trống
    if (name === "") {
      alert("Vui lòng nhập tên sản phẩm!");
      return;
    }

    // ✅ Kiểm tra danh mục
    if (!categories) {
      alert("Vui lòng chọn danh mục!");
      return;
    }

    if (window.editingId) {
      var uploatData = {
        name: name,
        product_id: categories,
        price: price,
        detail: detail,
        image: shop_img,
      };

      uploatShopCAPI(window.editingId, uploatData, function () {
        getadminshop(renderAdminshop);
        resetForm();
      });
    } else {
      getadminshop(function (shops) {
        var maxId = shops.reduce((max, c) => (c.id > max ? c.id : max), 0);

        var fromData = {
          id: maxId + 1,
          name: name,
          product_id: categories,
          price: price,
          detail: detail,
          image: shop_img,
        };

        createShopSCAPI(fromData, function () {
          getadminshop(renderAdminshop);
          resetForm();
        });
      });
    }
  };
}

// Reset form sau khi tạo/cập nhật
function resetForm() {
  document.getElementById("about_title").value = "";
  document.getElementById("fileUpload1").value = "";
  document.getElementById("categories").textContent = "Thêm";

  window.editingId = null;
  window.oldImg = null;
}

// Show file name

const fileInputs = document.querySelectorAll(".fileUpload");
const fileNames = document.querySelectorAll(".file-name");

fileInputs.forEach((input, index) => {
  input.addEventListener("change", function () {
    if (this.files.length > 0) {
      fileNames[index].textContent = this.files[0].name;

      // ✅ Hiện preview ảnh
      const reader = new FileReader();
      reader.onload = function (e) {
        const imgPreview = input
          .closest(".admin-Servicesimg")
          .querySelector("img");
        imgPreview.src = e.target.result;
      };
      reader.readAsDataURL(this.files[0]);
    } else {
      fileNames[index].textContent = "Không có tệp nào được chọn";
    }
  });
});
