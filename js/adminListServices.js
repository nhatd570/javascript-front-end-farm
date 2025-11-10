// Get Services
var adminListServicesAPI = "http://localhost:3000/list-services";
var adminServicesAPI = "http://localhost:3000/services";
function startAdminServices() {
  getAdminListServices(renderAdminListServices);
  getAdminServices(renderAdminServices);
  handleCreateCategories();
}

startAdminServices();

// Get APIServices
function getAdminServices(callback) {
  fetch(adminServicesAPI)
    .then(function (reponse) {
      return reponse.json();
    })
    .then(callback);
}
// Get API List Services

function getAdminListServices(callback) {
  fetch(adminListServicesAPI)
    .then(function (reponse) {
      return reponse.json();
    })
    .then(callback);
}
// create Categories
function createServices(data, callback) {
  var options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  };

  fetch(adminListServicesAPI, options)
    .then(function (reponse) {
      return reponse.json();
    })
    .then(callback);
}

// delete Categories

function deleteCourses(id) {
  var options = {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  };

  fetch(adminListServicesAPI + "/" + id, options)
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

function uploatServices(id, data, callback) {
  var options = {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  };

  fetch(adminListServicesAPI + "/" + id, options)
    .then(function (reponse) {
      return reponse.json();
    })
    .then(callback);
}

function renderAdminListServices(services) {
  // Get Categories
  const admin_table = document.querySelector(".adminListServices table tbody");
  const html = services.map(function (service) {
    return `               
                <tr class="courses-item-${service.id}">
                  <td>${service.id}</td>
                  <td>${service.name}</td>
                   <td>${service.services_id}</td>
                  <td><img src="img/slide/${service.img}" alt="" /></td>
                  <td>
                    <button onclick="handleUploatCourses(${service.id},'${service.services_id}','${service.name}','${service.img}','${service.detail}')">Uploat</button>
                    <button onclick="deleteCourses(${service.id})">xóa</button>
                  </td>
                </tr>
  
    `;
  });

  admin_table.innerHTML = html.join("");
}

// handle Uploat Courses

// Bấm "Sửa"
function handleUploatCourses(id, oldServicesId, oldName, oldImg, oldDetail) {
  // Đổ dữ liệu cũ vào input
  document.getElementById("about_title").value = oldName;
  document.getElementById("about_title1").value = oldDetail;
  document.getElementById("sort").value = oldServicesId;
  document.getElementById("about_img1").src = "img/slide/" + oldImg;

  // Lưu lại id + ảnh cũ
  window.editingId = id;
  window.oldImg = oldImg;
  // Đổi chữ nút "Thêm" thành "Cập nhật"
  document.querySelector("#categories").textContent = "Cập nhật";
}

// Khi bấm nút categories (dùng chung cho Create + Update)
function handleCreateCategories() {
  var create = document.getElementById("categories");

  create.onclick = function () {
    var name = document.querySelector("#about_title").value;
    var detail = document.querySelector("#about_title1").value;
    var fileInput1 = document.getElementById("fileUpload1");
    var categories = document.getElementById("sort").value;
    var service_img =
      fileInput1.files.length > 0
        ? fileInput1.files[0].name
        : window.oldImg || "";

    // Nếu đang sửa (có editingId) -> Update
    if (window.editingId) {
      var uploadData = {
        name: name,
        img: service_img,
        services_id: categories,
        detail: detail,
      };

      uploatServices(window.editingId, uploadData, function () {
        getAdminServices(renderAdminServices);
        resetForm();
      });
    } else {
      // Nếu không có editingId -> Create
      getAdminServices(function (services) {
        var maxId = services.reduce((max, c) => (c.id > max ? c.id : max), 0);

        var fromData = {
          id: maxId + 1,
          name: name,
          img: service_img,
          services_id: categories,
          detail: detail,
        };

        createServices(fromData, function () {
          getAdminServices(renderAdminServices);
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
  document.getElementById("fileUpload2").value = "";
  document.getElementById("categories").textContent = "Thêm";
  window.editingId = null;
  window.oldImg = null;
  window.oldIcon = null;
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

function renderAdminServices(services) {
  var ServicesCategories = document.querySelector(".ListServicesCategories");

  var html = services.map(function (service) {
    return `     
                <option  value="${service.id}">${service.name}</option>
  `;
  });
  ServicesCategories.innerHTML = html.join("");
}
