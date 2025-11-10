var adminShopCategoriesAPI = "http://localhost:3000/productcategories";

function startSCAPI() {
  getadminSCAPI(renderAdminSCAPI);
  handleCreateShop();
}

startSCAPI();

function getadminSCAPI(callback) {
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

  fetch(adminShopCategoriesAPI, options)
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
  fetch(adminShopCategoriesAPI + "/" + id, options)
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

  fetch(adminShopCategoriesAPI + "/" + id, options)
    .then(function (reponse) {
      return reponse.json("");
    })
    .then(callback);
}

function renderAdminSCAPI(shops) {
  var admin_table = document.querySelector(".admin-table table tbody");

  var html = shops.map(function (shop) {
    return `
                <tr class="courses-item-${shop.id}">
                  <td>${shop.id}</td>
                  <td>${shop.name}</td>
                  <td><img src="img/product/${shop.image}" alt="" /></td>
                  <td>
                    <button onclick="handleUploatCourses(${shop.id},'${shop.name}','${shop.img}')">Uploat</button>
                    <button onclick="deleteCourses(${shop.id})">xóa</button>
                  </td>
                </tr>
    `;
  });
  admin_table.innerHTML = html.join("");
}

function handleUploatCourses(id, oldName, oldImg) {
  // Get old Data
  document.getElementById("about_title").value = oldName;
  document.getElementById("about_img1").src = "img/slide/" + oldImg;

  // save id + old data
  window.editingId = id;
  window.oldImg = oldImg;

  // Change the add button to uploatdata

  document.querySelector("#categories").textContent = "Cập Nhật";
}

// handle categories ( user Create + Update)
function handleCreateShop() {
  var create = document.getElementById("categories");

  create.onclick = function () {
    var name = document.getElementById("about_title").value;
    var fileInput1 = document.getElementById("fileUpload1");
    var shop_img =
      fileInput1.files.length > 0
        ? fileInput1.files[0].name
        : window.oldImg || "";

    if (window.editingId) {
      var uploatData = {
        name: name,
        image: shop_img,
      };

      uploatShopCAPI(window.editingId, uploatData, function () {
        getadminSCAPI(renderAdminSCAPI);
        resetForm();
      });
    } else {
      getadminSCAPI(function (shops) {
        var maxId = shops.reduce((max, c) => (c.id > max ? c.id : max), 0);

        var fromData = {
          id: maxId + 1,
          name: name,
          image: shop_img,
        };

        createShopSCAPI(fromData, function () {
          getadminSCAPI(renderAdminSCAPI);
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
