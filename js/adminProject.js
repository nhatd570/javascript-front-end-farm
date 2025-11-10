// Get Services
var adminProjectAPI = "http://localhost:3000/project";

function startAdminProject() {
  getAdminProject(renderAdminProject);
  handleCreateProject();
}

startAdminProject();

function getAdminProject(callback) {
  fetch(adminProjectAPI)
    .then(function (reponse) {
      return reponse.json();
    })
    .then(callback);
}
// create Categories
function createProject(data, callback) {
  var options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  };

  fetch(adminProjectAPI, options)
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

  fetch(adminProjectAPI + "/" + id, options)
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

  fetch(adminProjectAPI + "/" + id, options)
    .then(function (reponse) {
      return reponse.json();
    })
    .then(callback);
}

function renderAdminProject(projects) {
  // Get Categories
  const admin_table = document.querySelector(".admin-table table tbody");
  const html = projects.map(function (project) {
    return `               
                <tr class="courses-item-${project.id}">
                  <td>${project.id}</td>
                  <td>${project.name}</td>
                  <td><img src="img/slide/${project.img}" alt="" /></td>
                  <td>
                    <button onclick="handleUploatCourses(${project.id},'${project.name}','${project.img}','${project.detail}','${project.farmer}','${project.duration}','${project.location}')">Uploat</button>
                    <button onclick="deleteCourses(${project.id})">xóa</button>
                  </td>
                </tr>
  
    `;
  });

  admin_table.innerHTML = html.join("");
}

// handle Uploat Courses

// Bấm "Sửa"
function handleUploatCourses(
  id,
  oldName,
  oldImg,
  oldDetail,
  oldFarmer,
  oldDuration,
  oldLocation
) {
  // Đổ dữ liệu cũ vào input
  document.getElementById("project_title").value = oldName;
  document.getElementById("about_img1").src = "img/slide/" + oldImg;
  document.getElementById("project_farmer").value = oldFarmer;
  document.getElementById("project_location").value = oldLocation;
  document.getElementById("project_content").value = oldDetail;
  document.getElementById("project_duration").value = oldDuration;

  // Lưu lại id đang sửa + dữ liệu cũ
  window.editingId = id;
  window.oldImg = oldImg;

  // Đổi chữ nút "Thêm" thành "Cập nhật"
  document.querySelector("#categories").textContent = "Cập nhật";
}

// Khi bấm nút categories (dùng chung cho Create + Update)
function handleCreateProject() {
  var create = document.getElementById("categories");

  create.onclick = function () {
    var name = document.querySelector("#project_title").value;
    var farmer = document.querySelector("#project_farmer").value;
    var duration = document.querySelector("#project_duration").value;
    var location = document.querySelector("#project_location").value;
    var detail = document.querySelector("#project_content").value;
    var fileInput1 = document.getElementById("fileUpload1");
    var Project_img =
      fileInput1.files.length > 0
        ? fileInput1.files[0].name
        : window.oldImg || "";

    // Nếu đang sửa (có editingId) -> Update
    if (window.editingId) {
      var uploadData = {
        name: name,
        img: Project_img,
        detail: detail,
        farmer: farmer,
        duration: duration,
        location: location,
      };

      uploatServices(window.editingId, uploadData, function () {
        getAdminProject(renderAdminProject);
        resetForm();
      });
    } else {
      // Nếu không có editingId -> Create
      getAdminProject(function (projects) {
        var maxId = projects.reduce((max, c) => (c.id > max ? c.id : max), 0);

        var fromData = {
          id: maxId + 1,
          name: name,
          img: Project_img,
          detail: detail,
          farmer: farmer,
          duration: duration,
          location: location,
        };

        createProject(fromData, function () {
          getAdminProject(renderAdminProject);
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
