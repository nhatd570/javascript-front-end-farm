// Get about
var adminAboutAPI = "http://localhost:3000/about";
function startAdminAbout() {
  getAdminAbout(renderAdminAbout);
}
startAdminAbout();

function getAdminAbout(callback) {
  fetch(adminAboutAPI)
    .then(function (reponse) {
      return reponse.json();
    })
    .then(callback);
}

function uploadAbout(id, data, callback) {
  var options = {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  };
  fetch(adminAboutAPI + "/" + id, options)
    .then(function (reponse) {
      return reponse.json();
    })
    .then(callback);
}

function renderAdminAbout(abouts) {
  var detailsAbout = document.querySelector(".detailsAbout");

  var html = abouts.map(function (about) {
    return `
          <!--about details list-->
        <div class="recentAbout">
          <div class="cardHeader">
            <h2>Recent Abouts</h2>
            <a href="#" class="btn">View All</a>
          </div>
          <div class="admin-about">
            <p>Title</p>
            <textarea
              id="about_title"
              name="content"
              rows="5"
              cols="50"
              placeholder=""
            >${about.title}</textarea>
            <p>Content</p>
            <textarea
              id="content"
              name="content"
              rows="5"
              cols="50"
              placeholder="${about.comention}"
            >${about.comention}</textarea>
            <div class="admin-aboutInput">
              <button onclick="handleUploatAbout(${about.id},'${about.title}','${about.img1}','${about.img2}','${about.comention}')">Lưu</button>
              <button>Làm lại</button>
            </div>
          </div>
        </div>
        <!--New img about -->
        <div class="recentCustomers">
          <div class="cardHeader">
            <h2>IMG</h2>
            <a href="#" class="btn">View All</a>
          </div>
          <div>
            <div class="admin-aboutimg">
              <img id="about_img1" src="img/slide/${about.img1}" alt="" />
              <div class="file-upload-container">
                <p class="file-name">Không có tệp nào được chọn</p>
                <label for="fileUpload1" class="custom-upload">Chọn tệp</label>
                <input type="file" class="fileUpload" id="fileUpload1" hidden />
              </div>
            </div>
            <div class="admin-aboutimg">
              <img id="about_img2" src="img/slide/${about.img2}" alt="" />
              <div class="file-upload-container">
                <p class="file-name">Không có tệp nào được chọn</p>
                <label for="fileUpload2" class="custom-upload">Chọn tệp</label>
                <input type="file" class="fileUpload" id="fileUpload2" hidden />
              </div>
            </div>
          </div>
        </div>
        `;
  });
  detailsAbout.innerHTML = html.join("");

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
            .closest(".admin-aboutimg")
            .querySelector("img");
          imgPreview.src = e.target.result;
        };
        reader.readAsDataURL(this.files[0]);
      } else {
        fileNames[index].textContent = "Không có tệp nào được chọn";
      }
    });
  });
}

function handleUploatAbout(id, title, img1, img2, comention) {
  var about_title = document.getElementById("about_title").value;
  var about_comention = document.getElementById("content").value;

  var fileInput1 = document.getElementById("fileUpload1");
  var fileInput2 = document.getElementById("fileUpload2");

  var about_img1 =
    fileInput1.files.length > 0 ? fileInput1.files[0].name : img1;
  var about_img2 =
    fileInput2.files.length > 0 ? fileInput2.files[0].name : img2;

  var uploadData = {
    title: about_title,
    img1: about_img1,
    img2: about_img2,
    comention: about_comention,
  };
  uploadAbout(id, uploadData, function () {
    getAdminAbout(renderAdminAbout);
  });
}
