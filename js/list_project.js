projectAPI = "http://localhost:3000/project";
const urlParams = new URLSearchParams(window.location.search);
const projectId = urlParams.get("id");

function startListProject() {
  getListProject(renderListProject);
}
startListProject();
function getListProject(listproject) {
  fetch(projectAPI)
    .then(function (reponse) {
      return reponse.json();
    })
    .then(listproject)
    .catch((err) => console.error("Lỗi fetch:", err));
}

function renderListProject(projects) {
  const filterList = projects.find((item) => item.id === projectId);
  if (filterList) {
    renderMainProject(filterList); // chỉ lấy phần tử đầu

    // các project còn lại
    const otherProjects = projects.filter((item) => item.id !== projectId);
    renderSimilarProjects(otherProjects);
  } else {
    document.querySelector(
      ".listProject-slide1"
    ).innerHTML = `<p>Không tìm thấy project với id = ${projectId}</p>`;
  }
}

function renderMainProject(item) {
  var listProject_slide1 = document.querySelector(".listProject-slide1");
  listProject_slide1.innerHTML = `
    <img class="listProject-slide1-img" src="img/slide/${item.img}" alt="">
       <div class="listProject-slide2">
        <div class="listProject-slide3">
            <p>${item.name}</p>
            <p>
            ${item.detail}
            </p>
        </div>
        <div class="listProject-slide4">
          <div class="listProject-slide5">
            <div class="listProject-slide6">
                <p>Services:</p>
                <p>${item.name}</p>
            </div>
              <div class="listProject-slide6">
                <p>Farmer:</p>
                <p>${item.farmer}</p>
            </div>
              <div class="listProject-slide6">
                <p>Duration:</p>
                <p>${item.duration}</p>
            </div>
              <div class="listProject-slide6">
                <p>Location:</p>
                <p>${item.location}</p>
             </div>
            <div class="listProject-slide7"> 
                <a href=""><img src="img/icon/Iconblack1.png" alt=""></a>
                <a href=""><img src="img/icon/Iconblack2.png" alt=""></a>
                <a href=""><img src="img/icon/Iconblack3.png" alt=""></a>
                <a href=""><img src="img/icon/Iconblack4.png" alt=""></a>
            </div>
            </div>
        </div>
  `;
}

// render danh sách các project còn lại
function renderSimilarProjects(projects) {
  var listProject_slide10 = document.querySelector(".listProject-slide10");
  listProject_slide10.innerHTML = projects
    .map(
      (item) => ` 
     <div class="listProject-slide11">
                <img src="img/slide/${item.img}" alt="">
                <p>${item.name}</p>
            </div>
       `
    )
    .join("");
}
